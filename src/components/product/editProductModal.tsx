import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  useDisclosure,
  ModalBody,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { removeToken } from "@/utils/auth";
import { Form, useNavigate } from "react-router-dom";
import queryClient from "@/services/queryClient";
import { Pencil } from "lucide-react";
import { FormProvider, useForm, Controller } from "react-hook-form";
import { useUpdateOrder } from "@/services/orders/queries";
import { useEffect, useState } from "react";
import { useEditCustomerSchema } from "@/validations/useEditCustomerSchema";
import { FormInput } from "../form/formInput";
import { Tooltip } from "@heroui/tooltip";
import { useEditProductSchema } from "@/validations/useEditProductSchema";
import { Textarea } from "@heroui/input";
import { NumberInput } from "@heroui/number-input";
import { useUpdateProduct } from "@/services/products/queries";
import { UpdateProductType } from "@/types/product/productRequests";

type EditProductProps = {
  productId: number;
  name: string;
  sku: string;
  description: string;
  quantity: number;
  price: number;
  category: string;
}

export default function EditProductModal({ productId, name, sku, description, quantity, price, category }: EditProductProps) {
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const resolver = useEditProductSchema();
  const defaultValues = {name, sku, description, quantity, price, category}
  const methods = useForm({ resolver, defaultValues });
  const { register, handleSubmit, reset, setValue, clearErrors } = methods;
  const [backendErrors, setBackendErrors] = useState({sku: '', name: ''});

  const { mutateAsync: updateProduct, isPending } = useUpdateProduct();

  const editProduct = async (data: any) => {
    try {
      const payload: UpdateProductType = {...data, id: productId}
      await updateProduct(payload);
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
    <Tooltip content="Edit product" className="text-sm" showArrow={true}> 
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
              <ModalHeader className="flex flex-col gap-1">Edit product {productId}</ModalHeader>
              <ModalBody>
              <FormProvider {...methods}>
                <form onSubmit={handleSubmit(editProduct)}>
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