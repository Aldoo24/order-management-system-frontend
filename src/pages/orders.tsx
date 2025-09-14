import { Key, useCallback, useEffect, useMemo, useState } from "react";
import { Spinner } from "@heroui/spinner";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Pagination } from "@heroui/pagination";
import { ArrowRight, ArrowLeft, SearchIcon } from "lucide-react";
import { Tooltip } from "@heroui/tooltip";
import { Chip } from "@heroui/chip";
import { useAllOrders } from "@/services/orders/queries";
import { OrderStatus } from "@/enum/order";
import { OrderReponseType } from "@/types/order/orderResponses";
import ProductsModal from "@/components/order/productsModal";
import DeleteOrderModal from "@/components/order/deleteOrderModal";
import EditOrderModal from "@/components/order/editOrderModal";
import { Input } from "@heroui/input";
import { useDebounce } from "@/hooks/useDebounce";
import { useParams } from "react-router-dom";
import CreateOrderModal from "@/components/order/createOrderModal";

export const orderStatusColorMap: Record<OrderStatus, string> = {
  [OrderStatus.PROCESSING]: "warning",
  [OrderStatus.SHIPPED]: "success",
  [OrderStatus.DELIVERED]: "primary"
}

export default function OrdersTable() {
  const params = useParams();
  const [page, setPage] = useState(1);
  const [filterValue, setFilterValue] = useState(params?.customerName);
  const debouncedSearch = useDebounce(filterValue, 500);
  const [hasPrev, setHasPrev] = useState(false);
  const [hasNext, setHasNext] = useState(false);

  const {data: allOrdersReponse, isLoading} = useAllOrders({
    page: page,
    limit: 10,
    customer: debouncedSearch
  });
  
  const allOrdersData = useMemo(() => allOrdersReponse, [allOrdersReponse]);

  const rowsPerPage = 10;

  const pages = useMemo(() => {
      return allOrdersReponse?.meta.total ? Math.ceil(allOrdersReponse.meta.total / rowsPerPage) : 0;
  }, [allOrdersReponse?.meta.total, rowsPerPage]);

  useEffect(() => {
    setHasPrev(Boolean(allOrdersData?.links.prev) ?? false);
    setHasNext(Boolean(allOrdersData?.links.next) ?? false);
  }, [allOrdersData]);

  const renderCell = useCallback((order: OrderReponseType, columnKey: string) => {
      const cellValue = order[columnKey];

      switch (columnKey) {
        case "user":
          return order.customer.email;
        case "status":
          return (
            <Chip
              className="capitalize text-black" 
              color={orderStatusColorMap[cellValue as OrderStatus]} 
              size="sm" 
              variant="flat"
              >
              {cellValue}
            </Chip>
          );
        case "created_at":
        case "updated_at":
          return cellValue.split(".")[0];
        case "actions":
          return (
            <div className="flex justify-evenly">
              <Tooltip content="View order's products" className="text-sm" showArrow={true}>
                <ProductsModal orderId={order.id} productsList={order.items}  />
              </Tooltip>

              <Tooltip content="Edit order" className="text-sm" showArrow={true}> 
                <EditOrderModal orderId={order.id} status={order.status} productsList={order.items}/>
              </Tooltip>

              <Tooltip content="Delete order" className="text-sm" showArrow={true}> 
                <DeleteOrderModal orderId={order.id} />
              </Tooltip>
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
            placeholder="Search orders by customer"
            startContent={
                <SearchIcon className="text-lg text-default-400 pointer-events-none shrink-0" size={20}/>
            }
            type="text"
            className="max-w-xs"
            value={filterValue}
            onValueChange={setFilterValue}
          />
        <CreateOrderModal/>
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
              <TableColumn key="user">User</TableColumn>
              <TableColumn key="status">Status</TableColumn>
              <TableColumn key="quantity">Quantity</TableColumn>
              <TableColumn key="total">Total</TableColumn>
              <TableColumn key="created_at">Created at</TableColumn>
              <TableColumn key="updated_at">Updated at</TableColumn>
              <TableColumn key="actions">Actions</TableColumn>
          </TableHeader>
          <TableBody
              items={allOrdersReponse?.data ?? []}
              loadingContent={<Spinner />}
              loadingState={loadingState}
          >
              {(item) => (
              <TableRow key={item?.id}>
                  {(columnKey: Key) => <TableCell>{renderCell(item, columnKey as string)}</TableCell>}
              </TableRow>
              )}
          </TableBody>
      </Table>
    </div>
  );
}