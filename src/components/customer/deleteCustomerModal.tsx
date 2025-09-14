import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Trash } from "lucide-react";
import { useDeleteCustomer } from "@/services/costumers/queries";
import { Tooltip } from "@heroui/tooltip";

type DeleteCustomerModal = {
    customerId: number;
}

export default function DeleteCustomerModal({ customerId }: DeleteCustomerModal) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const { mutateAsync: deleteCustomer, isPending } = useDeleteCustomer();

  const handleDelete = async () => {
    await deleteCustomer(customerId);
  }

  return (
    <>
    <Tooltip content="Delete customer" className="text-sm" showArrow={true}> 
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
              <ModalHeader className="flex flex-col gap-1">Are you sure you want delete customer {customerId}?</ModalHeader>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="danger" onPress={handleDelete} isLoading={isPending}>
                  Delete customer
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}