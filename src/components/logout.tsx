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

export default function Logout() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    queryClient.removeQueries();
    navigate("/login");  
  }

  return (
    <>
      <Button color="danger" variant="flat" onPress={onOpen}>Log out</Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Are you sure you want to log out?</ModalHeader>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="danger" onPress={logout}>
                  Logout
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}