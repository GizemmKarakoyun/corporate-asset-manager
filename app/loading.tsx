// app/loading.tsx
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 text-white">
      <div className="text-2xl font-semibold">
        ⌛ Sunucudan Veriler Yükleniyor...
      </div>
    </div>
  );
}
