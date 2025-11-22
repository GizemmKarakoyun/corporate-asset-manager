'use client'; 

// 🚨 EKLENMESİ GEREKEN İMPORT
import { useState } from 'react'; 
import { createAsset } from '@/lib/actions'; // Server Action'ı import ettik

export default function AssetForm() {
    // Formun submit durumunu takip etmek için basit bir state
    const [status, setStatus] = useState('');
    
    // Server Action'ı formun action prop'u üzerinden çağırıyoruz
    const actionHandler = async (formData: FormData) => {
        setStatus('Gönderiliyor...');
        
        // Hata durumunu yönetmek için try/catch kullanmak iyi bir alışkanlıktır
        try {
            const result = await createAsset(formData); // Server Action'ı çağır!
            
            if (result.success) {
                setStatus(`Başarıyla eklendi: ${result.name}`);
                // Formu temizle
                (document.getElementById('asset-form') as HTMLFormElement).reset();
            } else {
                setStatus('Hata oluştu.');
            }
        } catch (error) {
            console.error("Action sırasında beklenmedik hata:", error);
            setStatus('Beklenmedik bir hata oluştu.');
        }
    };

    return (
        <form id="asset-form" action={actionHandler} className="mt-8 p-6 bg-white rounded-lg shadow-xl max-w-sm">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Yeni Demirbaş Kaydı</h3>
            <input 
                type="text" 
                name="assetName" // Server Action'ın yakalayacağı isim
                placeholder="Örn: Yeni Monitör, Yazılım Lisansı"
                required
                className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
            <button 
                type="submit" 
                className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition"
            >
                Kaydet
            </button>
            <p className="mt-4 text-sm text-center text-gray-600">{status}</p>
        </form>
    );
}