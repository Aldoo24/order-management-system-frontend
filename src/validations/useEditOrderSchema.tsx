import { useMemo } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { OrderStatus } from "@/enum/order";

export const useEditOrderSchema = () => {
    const validations = useMemo(
        () => {
          return z.object({
            quantities: z.record(
              z.string(),
              z.preprocess(
                (val) => (val === "" ? undefined : Number(val)),
                z.number().min(1, "Quantity must be at least 1")
              )
            ),
            status: z.enum(OrderStatus),
            removedOrderItems: z.record(
              z.string(),
              z.preprocess(
                (val) => (val === "" ? undefined : Boolean(val)),
                z.boolean()
              )
            )
          })
        }, []
    );

    return zodResolver(validations);
}