import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { ToastContext, type ToastInput, type ToastVariant } from './toastContext';

interface ToastItem extends ToastInput {
  id: string;
  variant: ToastVariant;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (input: ToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const variant: ToastVariant = input.variant ?? 'success';
      setItems((prev) => [...prev.slice(-3), { ...input, id, variant }]);
      setTimeout(() => dismiss(id), 4500);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex flex-col gap-2.5 sm:left-auto sm:w-full sm:max-w-sm"
      >
        {items.map((toast) => {
          const styles: Record<ToastVariant, string> = {
            success: 'border-emerald-200 bg-white text-[#18181B]',
            error: 'border-red-200 bg-white text-[#18181B]',
            warning: 'border-amber-300 bg-white text-[#18181B]',
            info: 'border-indigo-200 bg-white text-[#18181B]',
          };
          const iconMap: Record<ToastVariant, ReactNode> = {
            success: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />,
            error: <XCircle className="h-5 w-5 shrink-0 text-red-600" />,
            warning: <AlertTriangle className="h-5 w-5 shrink-0 text-[#F59E0B]" />,
            info: <Info className="h-5 w-5 shrink-0 text-[#4338CA]" />,
          };
          return (
            <div
              key={toast.id}
              role="status"
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border p-4 shadow-lg transition-all ${styles[toast.variant]}`}
            >
              {iconMap[toast.variant]}
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label="Bildirişi bağla"
                onClick={() => dismiss(toast.id)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
