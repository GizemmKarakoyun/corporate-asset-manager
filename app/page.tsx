

// app/page.tsx (DEĞİŞİKLİKLERİ YAPTIKTAN SONRAKİ SON HALİ)

import Counter from '@/components/Counter';
import AssetForm from '@/components/AssetForm'; // Yeni import

// ... getData fonksiyonu aynı kalıyor ...
async function getData() {
    // ...
    // ...
    return "Sunucudan Gelen Veri: Demirbaş Sistemi Aktif 🚀";
}

export default async function Home() {
  const message = await getData();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-10 bg-black text-white">
      <h1 className="text-4xl font-bold mb-5">Kurumsal Envanter</h1>
      <p className="text-green-400 text-xl font-mono border p-4 border-green-700 rounded-lg mb-5">
        {message}
      </p>
      
      <div className="flex gap-10">
        <Counter /> {/* Eski Client Component */}
        <AssetForm /> {/* Yeni Client Form Component */}
      </div>
    </div>
  );
}
