import { addToast } from '@heroui/toast';
import { QueryClient } from '@tanstack/react-query';

const formatErrorMessage = (message: string | string[]) => {
  if (Array.isArray(message)) return message;
  return [message];
};

const handleError = (error: any) => {
  const messages = formatErrorMessage(error.response?.data.message);
  for (const message of messages) {
    addToast({
        title: "Request error",
        description: message,
        color: "danger"
    });
  }
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 0,
      refetchOnWindowFocus: true,
      refetchOnMount: true,
      refetchOnReconnect: false,
      refetchIntervalInBackground: false,
      refetchInterval: false,
      staleTime: 1000 * 60 * 60, // 1 hour
      gcTime: 1000 * 60 * 60, // 1 hour
      throwOnError: (error: any) => {
        if (error.status === 422) {
          return error;
        }

        handleError(error);
      },
    },
    mutations: {
      onError: (error: any) => {
        console.log(error);
        if (error.status === 422) {
            return error;
        }

        handleError(error);
      }
    },
  },
});

export default queryClient;