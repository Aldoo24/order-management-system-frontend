import { useMemo } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const phoneNumberRegex = /^\+?[0-9-]+$/;

export const useEditCustomerSchema = () => {
    const validations = useMemo(
        () => {
          return z.object({
            name: z.string().min(1, { message: 'Name should not be empty'}),
            email: z.email().min(1, { message: 'Email should not be empty'}),
            phone_number: z.string().regex(phoneNumberRegex, "Invalid phone number"),
            address: z.string().min(1, { message: 'Phone number should not be empty' })
          })
        }, []
    );

    return zodResolver(validations);
}