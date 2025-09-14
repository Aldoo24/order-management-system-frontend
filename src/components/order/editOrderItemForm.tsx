import { Product } from "@/types/order/orderResponses"
import { FormInput } from "../form/formInput";
import { Minus } from "lucide-react";
import { Checkbox } from "@heroui/checkbox";
import { Input } from "@heroui/input";
import { NumberInput } from "@heroui/number-input";
import { Controller, useFormContext } from "react-hook-form";

type EditOrderItemFormProps = {
    orderItem: Product;
}

export default function EditOrderItemForm({ orderItem }: EditOrderItemFormProps) {
    const { register, control } = useFormContext();

    return (
        <div className="flex justify-between">
            <div className="flex flex-col">
                <div>
                    <span className="inline-block w-[70px] text-small font-semibold">name: </span> 
                    <span className="inline-block w-[80px] text-small text-gray-500">{orderItem.product_name}</span>
                </div>
                <div>
                    <span className="inline-block w-[70px] text-small font-semibold">price: </span>
                    <span className="inline-block w-[80px] text-small text-gray-500">{orderItem.product_price}</span>
                </div>
                <div className="pb-4">
                    <span className="inline-block w-[70px] text-small font-semibold">total: </span>
                    <span className="inline-block w-[80px] text-small text-gray-500">{orderItem.total}</span>
                </div>
            </div>
            <div>
                <Controller
                    name={`quantities.${orderItem.product_id}`}
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                    <NumberInput
                        label="quantity"
                        isRequired
                        value={field.value as number}
                        minValue={1}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        ref={field.ref}
                    />
                    )}
                />
            </div>
            <div>
                <Checkbox icon={<Minus/>} color="danger" {...register(`removedOrderItems.${orderItem.product_id}`)}>
                    Remove
                </Checkbox>
            </div>
        </div>
    )
}