export const resolveErrorMessage = (error: unknown): string => {
  const errorInstance = error instanceof Error;

  if (errorInstance) {
    return error.message;
  }
  return "Something went wrong.";
};