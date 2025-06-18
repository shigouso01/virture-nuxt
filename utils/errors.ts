import { FetchError } from 'ofetch';

export function handleFetchError(error: unknown) {
  const toast = useToast();

  if (error instanceof FetchError) {
    const customError = error.data as { message?: string };
    toast.add({
      title: 'Error',
      description: customError?.message || 'Error inesperado al obtener datos',
      color: 'error',
    });
  }
  else {
    toast.add({
      description: 'Ocurrió un error inesperado',
      color: 'error',
    });
  }
}
