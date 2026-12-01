import { Info } from 'lucide-react';

export default function ToastMessage({ toast }) {
  if (!toast) return null;

  const colorClasses = toast.type === 'success'
    ? 'border-emerald-700 bg-emerald-900'
    : toast.type === 'error'
      ? 'border-rose-700 bg-rose-900'
      : 'border-slate-700 bg-slate-900';

  return (
    <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-50">
      <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium text-white shadow-lg ${colorClasses}`}>
        <Info className="h-4 w-4 shrink-0" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
