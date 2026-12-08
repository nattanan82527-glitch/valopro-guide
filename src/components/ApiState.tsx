import { AlertTriangle, LoaderCircle } from 'lucide-react';

export function LoadingState({ label = 'กำลังโหลดข้อมูล...' }: { label?: string }) {
  return <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-slate-400"><LoaderCircle className="animate-spin text-[#ff4655]" size={28} /><span className="text-sm">{label}</span></div>;
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-400/[0.04] p-6 text-center"><AlertTriangle size={28} className="text-rose-300" /><p className="mt-3 text-sm text-slate-200">โหลดข้อมูลไม่สำเร็จ</p><p className="mt-1 max-w-lg text-xs leading-5 text-slate-500">{message}</p>{onRetry && <button onClick={onRetry} className="mt-4 rounded-lg bg-[#ff4655] px-4 py-2 text-sm font-semibold text-white">ลองอีกครั้ง</button>}</div>;
}
