
import { useToast as useToastShadcn } from "@/components/ui/use-toast";

type ToastType = "info" | "success" | "warning" | "error";

interface ToastOptions {
  title?: string;
  description?: string;
  duration?: number;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const useToast = () => {
  const { toast } = useToastShadcn();

  const showToast = (type: ToastType, options: ToastOptions) => {
    let variant: "default" | "destructive" = "default";
    
    switch(type) {
      case "error":
        variant = "destructive";
        break;
      case "info":
      case "success":
      case "warning":
      default:
        variant = "default";
        break;
    }
    
    toast({
      variant,
      title: options.title,
      description: options.description,
      duration: options.duration || 5000,
      action: options.action,
    });
  };

  const success = (options: ToastOptions) => {
    showToast("success", options);
  };

  const warning = (options: ToastOptions) => {
    showToast("warning", options);
  };

  const info = (options: ToastOptions) => {
    showToast("info", options);
  };

  const error = (options: ToastOptions) => {
    showToast("error", options);
  };

  return {
    success,
    warning,
    info,
    error,
    toast,
  };
};
