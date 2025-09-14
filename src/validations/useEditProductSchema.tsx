import { useMemo } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const useEditProductSchema = () => {
    const validations = useMemo(
        () => {
          return z.object({
            name: z.string().min(1, "Name cannot be empty"),
            sku: z.string().min(1, "SKU cannot be empty"),
            description: z.string().min(10, "Description must have at least 10 characters"),
            quantity: z.preprocess(
                (val) => (val === "" ? undefined : Number(val)),
                z.number().min(1, "Quantity must be at least 1")
            ),
            price: z.float64(),
            category: z.string().min(1, "Category cannot be empty")
          })
        }, []
    );

    return zodResolver(validations);
}