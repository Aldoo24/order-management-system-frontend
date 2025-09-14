import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Trash } from "lucide-react";
import { Tooltip } from "@heroui/tooltip";
import { useDeleteProduct } from "@/services/products/queries";

type DeleteProductModal = {
    productId: number;
}

export default function DeleteProductModal({ productId }: DeleteProductModal) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const { mutateAsync: deleteProduct, isPending } = useDeleteProduct();

  const handleDelete = async () => {
    await deleteProduct(productId);
  }

  return (
    <>
    <Tooltip content="Delete product" className="text-sm" showArrow={true}> 
      <Button
        isIconOnly
        aria-label="delete-order"
        className="bg-transparent text-pink-700"
        size="sm"
        onPress={onOpen}
    >
        <Trash size={20}/>
      </Button>
    </Tooltip>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Are you sure you want delete product {productId}?</ModalHeader>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="danger" onPress={handleDelete} isLoading={isPending}>
                  Delete product
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}