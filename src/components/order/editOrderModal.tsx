import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
  ModalBody,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Pencil } from "lucide-react";
import { Product } from "@/types/order/orderResponses";
import EditOrderItemForm from "./editOrderItemForm";
import { FormProvider, useForm } from "react-hook-form";
import { useEditOrderSchema } from "@/validations/useEditOrderSchema";
import { Select, SelectItem } from "@heroui/select";
import { OrderStatus } from "@/enum/order";
import { useUpdateOrder } from "@/services/orders/queries";
import { useEffect } from "react";

type EditOrderProps = {
  orderId: number;
  status: OrderStatus;
  productsList: Product[];
}

type EditOrderFormType = {
  status: OrderStatus;
  quantities: Record<string, number>;
  removedOrderItems: Record<string, boolean>;
}

export default function EditOrderModal({ orderId, status, productsList }: EditOrderProps) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const resolver = useEditOrderSchema();
  const defaultValues = {
      quantities: productsList.reduce((acc: any, item: Product) => {
        acc[item.product_id] = item.quantity
        return acc
      }, {}),
      status: status,
      removedOrderItems: productsList.reduce((acc: any, item: Product) => {
        acc[item.product_id] = false;
        return acc;
      }, {})
  }

  console.log(defaultValues);

  const methods = useForm({ resolver, defaultValues });
  const { register, handleSubmit, reset } = methods;

  const { mutateAsync: updateOrder, isPending } = useUpdateOrder();

  const editOrder = async (data: EditOrderFormType) => {
    const orderItems: Record<number, number> = {};

    console.log(data);

    for (const key of Object.keys(data.removedOrderItems)) {
      if (data.removedOrderItems[key]) {
        continue;
      }
      orderItems[Number(key)] = data.quantities[key];
    }

    await updateOrder({
      id: orderId,
      status: data.status,
      products: orderItems
    });
  }

  useEffect(() => {
    reset(defaultValues);
  }, [isOpen]);

  return (
    <>
      <Button
        isIconOnly
        aria-label="edit-order"
        className="bg-transparent text-yellow-500"
        size="sm"
        onPress={onOpen}
    >
        <Pencil size={20}/>
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="xl" scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Edit order {orderId}</ModalHeader>
              <ModalBody>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(editOrder)}>
                      <div className="flex flex-col gap-10">
                        <div>
                            <Select
                              label="Select the status"
                              {...register("status")}
                              isRequired>
                                <SelectItem key={OrderStatus.PROCESSING}>{OrderStatus.PROCESSING}</SelectItem>
                                <SelectItem key={OrderStatus.DELIVERED}>{OrderStatus.DELIVERED}</SelectItem>
                                <SelectItem key={OrderStatus.SHIPPED}>{OrderStatus.SHIPPED}</SelectItem>
                            </Select>
                        </div>
                        <div className="rounded-lg shadow p-5">
                            {productsList.map(product => (
                                <EditOrderItemForm key={product.product_id} orderItem={product}/>
                            ))}
                        </div>
                      </div>
                      <div className="w-full flex justify-end pt-6 gap-2">
                        <Button color="danger" variant="light" onPress={onClose}>
                            Close
                        </Button>
                        <Button color="primary" type="submit" isLoading={isPending}>
                            Submit
                        </Button>
                
                      </div>
                    
                </form>
              </FormProvider>
              </ModalBody>
              <ModalFooter>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}