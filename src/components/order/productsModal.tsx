import {
  Modal,
  ModalContent,
  ModalHeader,
  useDisclosure,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Car, Eye } from "lucide-react";
import { Product } from "@/types/order/orderResponses";
import { Card } from "@heroui/card";

type ProductsModalProps = {
    orderId: number;
    productsList: Product[];
}

export default function ProductsModal({ orderId, productsList }: ProductsModalProps) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();

  return (
    <>
      <Button 
        isIconOnly
        aria-label="edit-order"
        className="bg-transparent text-primary"
        size="sm"
        onPress={onOpen}
    >
        <Eye size={20}/>
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col">Products for order {orderId}</ModalHeader>
              <ModalBody>
                {productsList.map(product => (
                    <div className="flex flex-col border-b-1 border-gray-200">
                        <div>
                            <span className="inline-block w-[70px] text-small font-semibold">name: </span> 
                            <span className="text-small text-gray-500">{product.product_name}</span>
                        </div>
                        <div>
                            <span className="inline-block w-[70px] text-small font-semibold">price: </span>
                            <span className="text-small text-gray-500">{product.product_price}</span>
                        </div> 
                        <div>
                            <span className="inline-block w-[70px] text-small font-semibold">quantity: </span>
                            <span className="text-small text-gray-500">{product.quantity}</span>
                        </div> 
                        <div className="pb-4">
                            <span className="inline-block w-[70px] text-small font-semibold">total: </span>
                            <span className="text-small text-gray-500">{product.total}</span>
                        </div> 
                    </div> 
                ))}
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