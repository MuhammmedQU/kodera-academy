import { createContext, useContext } from 'react';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

export interface ToastContextValue {
  showToast: (input: ToastInput) => void;
}

const noopToast: ToastContextValue = {
  showToast: () => {},
};

export const ToastContext = createContext<ToastContextValue>(noopToast);

export function useToast(): ToastContextValue {
  return useContext(ToastContext);
}
