'use server';

// 🚨 YENİ İMPORT: next/cache'den alıyoruz
import { revalidatePath } from 'next/cache'; 

export async function createAsset(formData: FormData) {
    const name = formData.get('assetName') as string;

    // ... (Loglama kısmı aynı kalıyor) ...

    console.log("-----------------------------------------");
    console.log(`✨ SERVER ACTION BAŞARILI: Yeni demirbaş alındı: ${name}`);
    console.log("-----------------------------------------");

    // 🚨 YENİ SATIR: Ana sayfayı ('/') yenileme emri veriyoruz.
    revalidatePath('/'); 

    return { success: true, name };
}