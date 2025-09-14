import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { removeToken } from "@/utils/auth";
import { useNavigate } from "react-router-dom";
import queryClient from "@/services/queryClient";
import { useDeleteOrder } from "@/services/orders/queries";
import { Trash } from "lucide-react";

type DeleteOrderModal = {
    orderId: number;
}

export default function DeleteOrderModal({ orderId }: DeleteOrderModal) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const { mutateAsync: deleteOrder, isPending } = useDeleteOrder();

  const handleDelete = async () => {
    await deleteOrder(orderId);
  }

  return (
    <>
      <Button
        isIconOnly
        aria-label="delete-order"
        className="bg-transparent text-pink-700"
        size="sm"
        onPress={onOpen}
    >
        <Trash size={20}/>
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Are you sure you want delete order {orderId}?</ModalHeader>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="danger" onPress={handleDelete} isLoading={isPending}>
                  Delete order
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}