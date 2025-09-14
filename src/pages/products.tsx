import { useCallback, useEffect, useMemo, useState } from "react";
import { Spinner } from "@heroui/spinner";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Pagination } from "@heroui/pagination";
import { ArrowRight, ArrowLeft, SearchIcon } from "lucide-react";
import { OrderStatus } from "@/enum/order";
import { Input } from "@heroui/input";
import { useDebounce } from "@/hooks/useDebounce";
import { useAllProducts } from "@/services/products/queries";
import { ProductResponseType } from "@/types/product/productResponses";
import DeleteProductModal from "@/components/product/deleteProductModal";
import EditProductModal from "@/components/product/editProductModal";
import CreateProductModal from "@/components/product/createProductModal";

export const orderStatusColorMap: Record<OrderStatus, string> = {
  [OrderStatus.PROCESSING]: "warning",
  [OrderStatus.SHIPPED]: "success",
  [OrderStatus.DELIVERED]: "primary"
}

export default function ProductsTable() {
  const [page, setPage] = useState(1);
  const [filterValue, setFilterValue] = useState("");
  const debouncedSearch = useDebounce(filterValue, 500);
  const [hasPrev, setHasPrev] = useState(false);
  const [hasNext, setHasNext] = useState(false);

  const {data: allProductsResponse, isLoading} = useAllProducts({
    page: page,
    limit: 10,
    search: debouncedSearch
  });
  
  const allProductsData = useMemo(() => allProductsResponse, [allProductsResponse]);

  const rowsPerPage = 10;

  const pages = useMemo(() => {
      return allProductsResponse?.meta.total ? Math.ceil(allProductsResponse.meta.total / rowsPerPage) : 0;
  }, [allProductsResponse?.meta.total, rowsPerPage]);

  useEffect(() => {
    setHasPrev(Boolean(allProductsData?.links.prev) ?? false);
    setHasNext(Boolean(allProductsData?.links.next) ?? false);
  }, [allProductsData]);

  const renderCell = useCallback((product: ProductResponseType, columnKey: string) => {
      const cellValue = product[columnKey];

      switch (columnKey) {
        case "sku":
          return <span className="font-bold">{cellValue}</span>;
        case "created_at":
        case "updated_at":
          return cellValue.split(".")[0];
        case "actions":
          return (
            <div className="flex justify-evenly">

              <EditProductModal
                productId={product.id}
                name={product.name}
                sku={product.sku}
                description={product.description}
                quantity={product.quantity}
                price={product.price}
                category={product.category}
              />

              <DeleteProductModal productId={product.id} />
            </div>
          )
        default:
          return cellValue;
      }
    }, []);

  const loadingState = isLoading ? "loading" : "idle";

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <Input
            labelPlacement="outside"
            placeholder="Search products by name"
            startContent={
                <SearchIcon className="text-lg text-default-400 pointer-events-none shrink-0" size={20}/>
            }
            type="text"
            className="max-w-xs"
            value={filterValue}
            onValueChange={setFilterValue}
          />
          <CreateProductModal />
      </div>

      <Table
        color="default"
        aria-label="Orders table with client async pagination"
        isHeaderSticky
        classNames={{
            base: "max-h-[600px] overflow-y-scroll",
            wrapper: 'p-0 overflow-visible',
            th: ["text-default-500"],
            td: ["first:w-5", "!checked:bg-secondary"],
            tr: ["h-[60px]"]
        }}
        bottomContent={
            pages > 0 ? (
            <div className="sticky bottom-0 bg-white z-50">
                <div className="flex w-full justify-between p-3 shadow-[0_-5px_10px_rgba(0,0,0,0.05)]">
                    <button
                        onClick={() => hasPrev && setPage(page - 1)}
                        disabled={false}
                        className={`
                            flex items-center gap-1 px-3 py-2 text-[14px] rounded-md transition-colors
                            ${true 
                            ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-50' 
                            : 'text-gray-400 cursor-not-allowed'
                            }
                        `}
                        >
                        <ArrowLeft size={16} />
                        Previous
                    </button>
                    <Pagination
                        total={pages}
                        page={page}
                        onChange={(page) => setPage(page)}
                        classNames={{
                            item: "w-[40px] h-[40px] text-[14px] font-medium rounded-md",
                            cursor: "bg-primary text-white",
                            next: "hidden",
                            prev: "hidden",
                        }}
                        variant="light"
                        radius="md"
                        showControls={false}
                    />
                    <button
                        onClick={() => hasNext && setPage(page + 1)}
                        disabled={false}
                        className={`
                        flex items-center gap-1 px-3 py-2 text-[14px] rounded-md transition-colors
                        ${true
                            ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-50' 
                            : 'text-gray-400 cursor-not-allowed'
                        }
                        `}
                    >
                        Next
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
            
            ) : null
        }
      >
          <TableHeader>
              <TableColumn key="id">Id</TableColumn>
              <TableColumn key="sku">Sku</TableColumn>
              <TableColumn key="name">Name</TableColumn>
              <TableColumn key="description">Description</TableColumn>
              <TableColumn key="quantity">Quantity</TableColumn>
              <TableColumn key="price">Price</TableColumn>
              <TableColumn key="category">Category</TableColumn>
              <TableColumn key="created_at">Created at</TableColumn>
              <TableColumn key="updated_at">Updated at</TableColumn>
              <TableColumn key="actions">Actions</TableColumn>
          </TableHeader>
          <TableBody
              items={allProductsResponse?.data ?? []}
              loadingContent={<Spinner />}
              loadingState={loadingState}
          >
              {(item) => (
              <TableRow key={item?.id}>
                  {(columnKey) => <TableCell>{renderCell(item, String(columnKey))}</TableCell>}
              </TableRow>
              )}
          </TableBody>
      </Table>
    </div>
  );
}