import { Button } from "@heroui/button";
import { CircleMinus } from "lucide-react";
import { Controller, useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { AsyncLoadingInput } from "../form/asyncLoadingInput";
import { useAllProductsInfinite } from "@/services/products/queries";
import { NumberInput } from "@heroui/number-input";

export default function ProductListForm() {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray<any>({
    control: control,
    name: 'products',
  });

  const selectedProducts: (string | number | null)[] = useWatch({ control, name: "products" }) || [];

  return (
    <div>
        {fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-4">
                <AsyncLoadingInput
                    queryFunction={useAllProductsInfinite}
                    name={`products.${index}`}
                    label={`Product ${index + 1}`}
                    filterIds={selectedProducts.filter(
                        (id) => id !== selectedProducts[index]
                    )}
                />
                <Controller
                    name={`quantities.${index}`}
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
                <Button
                    isIconOnly
                    onClick={() => remove(index)}
                    className="text-sm text-red-500 bg-transparent"
                >
                    <CircleMinus size={20}/>
                </Button>
                </div>
        ))}
        <Button
            variant="flat"
            color="primary"
            onClick={() => append('')}
        >
        + Add product
        </Button>
    </div>
    
  )
}