import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
  ModalBody,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useEditCustomerSchema } from "@/validations/useEditCustomerSchema";
import { FormInput } from "../form/formInput";
import { useCreateCustomer } from "@/services/costumers/queries";
import { NumberInput } from "@heroui/number-input";
import { Input } from "@heroui/input";
import { useState } from "react";



export default function CreateCustomerModal() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const resolver = useEditCustomerSchema();
  const methods = useForm({ resolver, shouldUnregister: false });
  const { register, handleSubmit, reset, setValue, clearErrors } = methods;
  const [backendErrors, setBackendErrors] = useState({name: '', email: '', phone_number: '', address: ''});

  const { mutateAsync: createCustomer, isPending } = useCreateCustomer();

  const handleCreateCustomer = async (data: any) => {
    try {
      await createCustomer(data);
    } catch (error: any) {
      const { errors } = error.response.data;
      setBackendErrors(errors);
    }
  }

  const changeValues = (event: any, input: any) => {
    setValue(input, event.target.value, { shouldValidate: true });
    clearErrors(input);
    setBackendErrors({...backendErrors, [input]: ''});
  }

  return (
    <>
      <Button color="primary" className="text-white" onPress={onOpen}>
        Create customer
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Create customer</ModalHeader>
              <ModalBody>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(handleCreateCustomer)}>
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