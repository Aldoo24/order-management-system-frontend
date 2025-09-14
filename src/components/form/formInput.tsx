import { useFormError } from '@/hooks/useFormError';
import { Input, InputProps } from '@heroui/input';
import { RegisterOptions, useFormContext, useWatch } from 'react-hook-form';

export type FormInputProps = InputProps & { name: string; backendError?: string; registerOptions?: RegisterOptions };

export const FormInput = ({ name, backendError, registerOptions, ...props }: FormInputProps) => {
  const { register } = useFormContext();
  const { isError, errorMessage } = useFormError(name);
  const value = useWatch({ name });

  return (
    <Input
      {...register(name, registerOptions)}
      value={value}
      isInvalid={backendError ? true : isError}
      errorMessage={backendError || errorMessage}
      {...props}
    />
  );
};