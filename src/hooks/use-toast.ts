
import * as React from "react";
import { toast as sonnerToast } from "sonner";
import { notification, NotificationIds } from "@/utils/notification";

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
    let type: 'info' | 'success' | 'error' | 'warning' = 'info';
    if (variant === 'destructive') {
      type = 'error';
    }
    
    // Create toast with Sonner through our notification utility
    notification.notify(type, title || description, {
      id,
      description: title ? description : undefined,
      action: action ? {
        label: action.altText || action.label,
        onClick: action.onClick,
      } : undefined,
      ...props
    });
    
    return {
      id,
      dismiss: () => sonnerToast.dismiss(id),
      update: (props: any) => {
        notification.update(id, props.title || props.description, {
          description: props.title ? props.description : undefined,
        });
      }
    };
  }, []);
  
  const dismiss = React.useCallback((toastId?: string) => {
    if (toastId) {
      sonnerToast.dismiss(toastId);
    } else {
      notification.clearAll();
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
