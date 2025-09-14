import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
  ModalBody,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { FormProvider, useForm, Controller } from "react-hook-form";
import { useUpdateOrder } from "@/services/orders/queries";
import { FormInput } from "../form/formInput";
import { useEditProductSchema } from "@/validations/useEditProductSchema";
import { Textarea } from "@heroui/input";
import { NumberInput } from "@heroui/number-input";
import { useState } from "react";
import { useCreateProduct } from "@/services/products/queries";
import { CreateProductType } from "@/types/product/productRequests";

export default function CreateProductModal() {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const resolver = useEditProductSchema();
  const methods = useForm({ shouldUnregister: false, resolver });
  const { register, handleSubmit, setValue, clearErrors } = methods;
  const [backendErrors, setBackendErrors] = useState({sku: '', name: ''});

  const { mutateAsync: createProduct, isPending } = useCreateProduct();

  const handleCreateProduct = async (data: CreateProductType) => {
    try {
      await createProduct(data);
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
        Create product
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Create product</ModalHeader>
              <ModalBody>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(handleCreateProduct)}>
                      <div className="flex flex-col gap-10">
                        <FormInput
                          label="name"
                          name="name"
                          isRequired
                          onChange={(e) => changeValues(e, "name")}
                          backendError={backendErrors.name}
                        />
                        <FormInput
                          label="SKU"
                          name="sku"
                          isRequired
                          onChange={(e) => changeValues(e, "sku")}
                          backendError={backendErrors.sku}
                        />
                        <Textarea {...register("description")} label="description" isRequired/>
                        <Controller
                          name="quantity"
                          control={methods.control}
                          rules={{ required: true }}
                          render={({ field }) => (
                            <NumberInput
                              label="quantity"
                              isRequired
                              minValue={1}
                              value={field.value as number}
                              onChange={field.onChange}
                              onBlur={field.onBlur}
                              ref={field.ref}
                            />
                          )}
                        />
                        <Controller
                          name="price"
                          control={methods.control}
                          rules={{ required: true }}
                          render={({ field }) => (
                            <NumberInput
                              label="price"
                              isRequired
                              minValue={1}
                              step={0.01}
                              value={field.value}
                              onChange={field.onChange}
                              onBlur={field.onBlur}
                              ref={field.ref}
                            />
                          )}
                        />
                        <FormInput label="category" name="category" isRequired/>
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