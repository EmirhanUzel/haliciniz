import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { sepetAPI } from '../services/api';

const SepetContext = createContext(null);
const STORAGE_KEY = 'sepet_misafir';

const getLocalSepet = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
};

export const SepetProvider = ({ children }) => {
  const { kullanici } = useAuth();
  const [sepet, setSepet] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(false);

  // Kullanıcı durumu değişince sepeti yükle
  useEffect(() => {
    if (kullanici && kullanici.id) {
      const localItems = getLocalSepet();
      if (localItems.length > 0) {
        setYukleniyor(true);
        (async () => {
          try {
            for (const item of localItems) {
              await sepetAPI.ekle(kullanici.id, item.hali.id, item.adet);
            }
            localStorage.removeItem(STORAGE_KEY);
          } catch { /* sessizce geç */ }
          await backendSepetGetir(kullanici.id);
        })();
      } else {
        backendSepetGetir(kullanici.id);
      }
    } else {
      // id yoksa (eski oturum) veya misafir → localStorage
      setSepet(getLocalSepet());
    }
  }, [kullanici]);

  const backendSepetGetir = async (kullaniciId) => {
    setYukleniyor(true);
    try {
      const res = await sepetAPI.getir(kullaniciId);
      setSepet(res.data);
    } catch (err) {
      console.error('Sepet yüklenemedi:', err);
    } finally {
      setYukleniyor(false);
    }
  };

  // kullanici var ama id yoksa (eski oturum) → localStorage ile devam et
  const backendKullan = kullanici && kullanici.id;

  // --- Sepete Ekle ---
  const sepeteEkle = async (hali, adet = 1) => {
    if (backendKullan) {
      const res = await sepetAPI.ekle(kullanici.id, hali.id, adet);
      setSepet(prev => {
        const var_ = prev.find(i => i.hali.id === hali.id);
        return var_
          ? prev.map(i => i.hali.id === hali.id ? res.data : i)
          : [...prev, res.data];
      });
    } else {
      setSepet(prev => {
        const var_ = prev.find(i => i.hali.id === hali.id);
        const yeni = var_
          ? prev.map(i => i.hali.id === hali.id
              ? { ...i, adet: Math.min(i.hali.stok, i.adet + adet) }
              : i)
          : [...prev, { hali, adet: Math.min(hali.stok, adet) }];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(yeni));
        return yeni;
      });
    }
  };

  // --- Sepetten Çıkar ---
  const sepettenCikar = async (haliId) => {
    if (backendKullan) {
      await sepetAPI.kaldir(kullanici.id, haliId);
    }
    setSepet(prev => {
      const yeni = prev.filter(i => i.hali.id !== haliId);
      if (!kullanici) localStorage.setItem(STORAGE_KEY, JSON.stringify(yeni));
      return yeni;
    });
  };

  // --- Adet Güncelle ---
  const adetGuncelle = async (haliId, yeniAdet) => {
    if (yeniAdet < 1) { await sepettenCikar(haliId); return; }

    if (backendKullan) {
      const res = await sepetAPI.adetGuncelle(kullanici.id, haliId, yeniAdet);
      setSepet(prev => prev.map(i => i.hali.id === haliId ? res.data : i));
    } else {
      setSepet(prev => {
        const yeni = prev.map(i =>
          i.hali.id === haliId
            ? { ...i, adet: Math.min(i.hali.stok, yeniAdet) }
            : i
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(yeni));
        return yeni;
      });
    }
  };

  // --- Sepeti Temizle ---
  const sepetiTemizle = async () => {
    if (backendKullan) {
      await sepetAPI.temizle(kullanici.id);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setSepet([]);
  };

  // --- Siparişe Dönüştür ---
  const siparisOlustur = async () => {
    if (!backendKullan) throw new Error('GirisGerekli');
    const res = await sepetAPI.siparisOlustur(kullanici.id);
    setSepet([]);
    return res.data;
  };

  const toplamAdet = sepet.reduce((acc, i) => acc + i.adet, 0);
  const toplamFiyat = sepet.reduce((acc, i) => acc + Number(i.hali.fiyat) * i.adet, 0);

  return (
    <SepetContext.Provider value={{
      sepet, yukleniyor,
      sepeteEkle, sepettenCikar, adetGuncelle, sepetiTemizle, siparisOlustur,
      toplamAdet, toplamFiyat,
    }}>
      {children}
    </SepetContext.Provider>
  );
};

export const useSepet = () => useContext(SepetContext);
