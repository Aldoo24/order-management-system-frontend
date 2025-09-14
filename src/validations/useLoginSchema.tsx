import { useMemo } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;

export const useLoginSchema = () => {
    const validations = useMemo(
        () => {
          return z.object({
            email: z.email().min(1, { message: 'Email should not be empty'}),
            password: z
            .string()
            .refine(
              (value) => passwordRegex.test(value),
              'Minimum eight characters, at least one number, one special character, one uppercase and one lowercase letter'
            )
          })
        }, []
    );

    return zodResolver(validations);
}