
export const useToast = () => {
  return {
    toast: (..._args: any[]) => ({}),
    toasts: [],
    dismiss: (..._args: any[]) => {}
  };
};

export const toast = (..._args: any[]) => ({});
