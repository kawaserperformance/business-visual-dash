
import * as React from "react";
import { toast as sonnerToast } from "sonner";
import { notification } from "@/utils/notification";

export type ToastProps = React.ComponentPropsWithoutRef<typeof sonnerToast>;

export interface ToastActionElement {
  altText: string;
  onClick: () => void;
  label: string;
}

// Compatibility layer with the old toast system
export function useToast() {
  const [toasts, setToasts] = React.useState<any[]>([]);

  // This is a compatibility hook for any components still using the old toast system
  // We're providing a similar API but using Sonner under the hood
  const toast = React.useCallback(({ title, description, variant, action, ...props }: any) => {
    const id = props.id || String(Date.now());
    
    // Map variant to notification type
    let type: 'success' | 'error' | 'warning' | 'info' = 'info';
    if (variant === 'destructive') {
      type = 'error';
    } else if (variant === 'default') {
      type = 'info';
    }
    
    // Create toast with Sonner through our notification utility
    switch (type) {
      case 'success':
        notification.success(title || description, {
          id,
          description: title ? description : undefined,
          action: action ? {
            label: action.altText || action.label,
            onClick: action.onClick,
          } : undefined,
          ...props
        });
        break;
      case 'error':
        notification.error(title || description, {
          id,
          description: title ? description : undefined,
          action: action ? {
            label: action.altText || action.label,
            onClick: action.onClick,
          } : undefined,
          ...props
        });
        break;
      case 'warning':
        notification.warning(title || description, {
          id,
          description: title ? description : undefined,
          action: action ? {
            label: action.altText || action.label,
            onClick: action.onClick,
          } : undefined,
          ...props
        });
        break;
      default:
        notification.info(title || description, {
          id,
          description: title ? description : undefined,
          action: action ? {
            label: action.altText || action.label,
            onClick: action.onClick,
          } : undefined,
          ...props
        });
        break;
    }
    
    return {
      id,
      dismiss: () => sonnerToast.dismiss(id),
      update: (props: any) => {
        sonnerToast.dismiss(id);
        toast({
          ...props,
          id
        });
      }
    };
  }, []);
  
  const dismiss = React.useCallback((toastId?: string) => {
    if (toastId) {
      sonnerToast.dismiss(toastId);
    } else {
      sonnerToast.dismiss();
    }
  }, []);

  return {
    toast,
    dismiss,
    toasts,
  };
}

// Export direct access to the toast function for convenience
export const toast = (props: any) => {
  const { toast } = useToast();
  return toast(props);
};
