import { useCallback, useEffect, useMemo, useState } from "react";
import { Spinner } from "@heroui/spinner";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";
import { Pagination } from "@heroui/pagination";
import { ArrowRight, ArrowLeft, Eye, SearchIcon } from "lucide-react";
import { Button } from "@heroui/button";
import { Tooltip } from "@heroui/tooltip";
import { OrderStatus } from "@/enum/order";
import { Input } from "@heroui/input";
import { useDebounce } from "@/hooks/useDebounce";
import { useAllCustomers } from "@/services/costumers/queries";
import DeleteCustomerModal from "@/components/customer/deleteCustomerModal";
import { CustomerResponseType } from "@/types/customer/customerResponses";
import { useNavigate } from "react-router-dom";
import EditCustomerModal from "@/components/customer/editCustomerModal";
import CreateCustomerModal from "@/components/customer/createCustomerModal";

export const orderStatusColorMap: Record<OrderStatus, string> = {
  [OrderStatus.PROCESSING]: "warning",
  [OrderStatus.SHIPPED]: "success",
  [OrderStatus.DELIVERED]: "primary"
}

export default function CustomersTable() {
  const [page, setPage] = useState(1);
  const [filterValue, setFilterValue] = useState("");
  const debouncedSearch = useDebounce(filterValue, 500);
  const [hasPrev, setHasPrev] = useState(false);
  const [hasNext, setHasNext] = useState(false);
  const navigate = useNavigate();

  const {data: allCustomersResponse, isLoading} = useAllCustomers({
    page: page,
    limit: 10,
    search: debouncedSearch
  });
  
  const allCustomersData = useMemo(() => allCustomersResponse, [allCustomersResponse]);

  const rowsPerPage = 10;

  const pages = useMemo(() => {
      return allCustomersResponse?.meta.total ? Math.ceil(allCustomersResponse.meta.total / rowsPerPage) : 0;
  }, [allCustomersResponse?.meta.total, rowsPerPage]);

  const viewOrders = (customerName: string) => {
    navigate(`/${customerName}`)
  }

  useEffect(() => {
    setHasPrev(Boolean(allCustomersData?.links.prev) ?? false);
    setHasNext(Boolean(allCustomersData?.links.next) ?? false);
  }, [allCustomersData]);

  const renderCell = useCallback((customer: CustomerResponseType, columnKey: string) => {
      const cellValue = customer[columnKey];

      switch (columnKey) {
        case "created_at":
        case "updated_at":
          return cellValue.split(".")[0];
        case "actions":
          return (
            <div className="flex justify-evenly">
              <Tooltip content="View customer's orders" className="text-sm" showArrow={true}>
                <Button 
                  isIconOnly
                  aria-label="view-customers-orders"
                  className="bg-transparent text-primary"
                  size="sm"
                  onPress={() => viewOrders(customer.name)}
                >
                    <Eye size={20}/>
                  </Button>
              </Tooltip>
              
              <EditCustomerModal
                customerId={customer.id}
                name={customer.name}
                email={customer.email}
                phone_number={customer.phone_number}
                address={customer.address}
              />
              <DeleteCustomerModal customerId={customer.id} />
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
            placeholder="Search customers by name"
            startContent={
                <SearchIcon className="text-lg text-default-400 pointer-events-none shrink-0" size={20}/>
            }
            type="text"
            className="max-w-xs"
            value={filterValue}
            onValueChange={setFilterValue}
          />
          <CreateCustomerModal/>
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
              <TableColumn key="name">Name</TableColumn>
              <TableColumn key="email">Email</TableColumn>
              <TableColumn key="phone_number">Phone number</TableColumn>
              <TableColumn key="address">Address</TableColumn>
              <TableColumn key="created_at">Created at</TableColumn>
              <TableColumn key="updated_at">Updated at</TableColumn>
              <TableColumn key="actions">Actions</TableColumn>
          </TableHeader>
          <TableBody
              items={allCustomersResponse?.data ?? []}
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