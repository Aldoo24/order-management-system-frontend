import { useMemo } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const useEditCustomerSchema = () => {
    const validations = useMemo(
        () => {
          return z.object({
            customer: z.string().min(1, { message: 'Customer should not be empty'}),
            products: z.array(z.string().min(1, 'Product should not be empty'))
                        .min(1, 'Add at least one item'),
            quantities: z.array(z.string().min(1, 'Quantity should not be empty'))
                        .min(1, 'Add at least one item'),
          })
        }, []
    );

    return zodResolver(validations);
}