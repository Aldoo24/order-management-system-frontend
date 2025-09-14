import { MutationFunction, UseMutationOptions } from '@tanstack/react-query';

export type UseMutationHookOptions<
  TData,
  TError = unknown,
  TVariables = void
> = Omit<UseMutationOptions<TData, TError, TVariables, unknown>, 'mutationFn'>;
