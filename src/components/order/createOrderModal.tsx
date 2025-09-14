import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
  ModalBody,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { FormProvider, useForm } from "react-hook-form";
import { useAllCustomersInfinite } from "@/services/costumers/queries";
import { AsyncLoadingInput } from "../form/asyncLoadingInput";
import ProductListForm from "./productListForm";
import { useCreateOrder } from "@/services/orders/queries";
import { CreateOrderType } from "@/types/order/orderRequests";

type CreateOrderFormType = {
    customer: string;
    products: string[];
    quantities: number[];
}

export default function CreateOrderModal() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  
  const methods = useForm<CreateOrderFormType>({ shouldUnregister: false });
  const { handleSubmit } = methods;

  const { mutateAsync: createOrder, isPending } = useCreateOrder();

  const handleCreateOrder = async (data: CreateOrderFormType) => {
    const products: Record<number, number> = {}
    for (let i = 0; i < data.products.length; i++) {
        products[Number(data.products[i])] = data.quantities[i];
    }

    const payload: CreateOrderType = {
        customer_id: data.customer,
        products: products
    }

    await createOrder(payload);
  }

  return (
    <>
      <Button color="primary" className="text-white" onPress={onOpen}>
        Create order
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Create order</ModalHeader>
              <ModalBody>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(handleCreateOrder)}>
                      <div className="flex flex-col gap-10">
                        <AsyncLoadingInput queryFunction={useAllCustomersInfinite} name="customer" label="Customer"/>
                        <ProductListForm />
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