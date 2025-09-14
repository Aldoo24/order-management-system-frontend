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
import { FormProvider, useForm } from "react-hook-form";
import { useUpdateOrder } from "@/services/orders/queries";
import { useEffect, useState } from "react";
import { useEditCustomerSchema } from "@/validations/useEditCustomerSchema";
import { FormInput } from "../form/formInput";
import { Tooltip } from "@heroui/tooltip";
import { useUpdateCustomer } from "@/services/costumers/queries";
import { UpdateCustomerType } from "@/types/customer/customerRequests";

type EditCustomerProps = {
  customerId: number;
  name: string;
  email: string;
  phone_number: string;
  address: string;
}

export default function EditCustomerModal({ customerId, name, email, phone_number, address }: EditCustomerProps) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const resolver = useEditCustomerSchema();
  const defaultValues = {name, email, phone_number, address}
  const methods = useForm({ resolver, defaultValues, shouldUnregister: false });
  const { register, handleSubmit, reset, setValue, clearErrors } = methods;
  const [backendErrors, setBackendErrors] = useState({name: '', email: '', phone_number: '', address: ''});


  const { mutateAsync: updateCustomer, isPending } = useUpdateCustomer();

  const editCustomer = async (data: any) => {
    try {
      const payload: UpdateCustomerType = {...data, id: customerId}
      await updateCustomer(payload);
    } catch (error: any) {
      const { errors } = error.response.data;
      setBackendErrors(errors);
    }
  }

  useEffect(() => {
    reset(defaultValues);
  }, [isOpen]);

  const changeValues = (event: any, input: any) => {
    setValue(input, event.target.value, { shouldValidate: true });
    clearErrors(input);
    setBackendErrors({...backendErrors, [input]: ''});
  }

  return (
    <>
    <Tooltip content="Edit customer" className="text-sm" showArrow={true}> 
      <Button
        isIconOnly
        aria-label="edit-order"
        className="bg-transparent text-yellow-500"
        size="sm"
        onPress={onOpen}
    >
        <Pencil size={20}/>
      </Button>
    </Tooltip>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Edit customer {customerId}</ModalHeader>
              <ModalBody>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(editCustomer)}>
                      <div className="flex flex-col gap-10">
                        <FormInput
                          label="name"
                          name="name"
                          isRequired
                          onChange={(e) => changeValues(e, "name")}
                          backendError={backendErrors.name}
                        />
                        <FormInput
                          label="email"
                          name="email"
                          type="email"
                          isRequired
                          onChange={(e) => changeValues(e, "email")}
                          backendError={backendErrors.email}
                        />
                        <FormInput
                          label="phone number"
                          name="phone_number"
                          isRequired
                          onChange={(e) => changeValues(e, "phone_number")}
                          backendError={backendErrors.phone_number}
                        />
                        <FormInput
                          label="address"
                          name="address"
                          isRequired
                          onChange={(e) => changeValues(e, "address")}
                          backendError={backendErrors.address}
                        />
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