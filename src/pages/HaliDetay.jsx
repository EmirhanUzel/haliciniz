import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { haliAPI, siparisAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useSepet } from '../context/SepetContext';
import { useAuthModal } from '../context/AuthModalContext';
import { getHaliResim } from '../utils/resim';


const HaliDetay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { kullanici } = useAuth();
  const { sepeteEkle } = useSepet();
  const { ac: modalAc } = useAuthModal();
  const [hali, setHali] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [adet, setAdet] = useState(1);
  const [mesaj, setMesaj] = useState('');
  const [siparisDurum, setSiparisDurum] = useState('');
  const [sepetMesaj, setSepetMesaj] = useState(false);

  useEffect(() => {
    haliAPI.idIleGetir(id)
      .then((res) => setHali(res.data))
      .catch(() => navigate('/'))
      .finally(() => setYukleniyor(false));
  }, [id]);

  const handleSepeteEkle = async () => {
    try {
      await sepeteEkle(hali, adet);
      setSepetMesaj(true);
      setTimeout(() => setSepetMesaj(false), 2500);
    } catch (err) {
      console.error('Sepete eklenemedi:', err);
    }
  };

  const handleSatinAl = async () => {
    if (!kullanici) {
      modalAc('giris');
      return;
    }
    try {
      const kullaniciData = JSON.parse(localStorage.getItem('kullanici'));
      await siparisAPI.siparisOlustur(kullaniciData.id, hali.id, adet);
      setSiparisDurum('basarili');
      setMesaj(`${adet} adet ${hali.ad} siparişiniz alındı!`);
    } catch (err) {
      setSiparisDurum('hata');
      setMesaj('Sipariş oluşturulurken hata oluştu!');
    }
  };

  if (yukleniyor) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
      <p style={{ color: '#888' }}>Yükleniyor...</p>
    </div>
  );

  if (!hali) return null;

  return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', paddingTop: '72px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 24px' }}>

        {/* Geri butonu */}
        <button onClick={() => navigate('/')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#6D0C0C', fontSize: '14px', fontWeight: '600',
          marginBottom: '32px', padding: 0, display: 'flex', alignItems: 'center', gap: '6px'
        }}>
          ← Koleksiyona Dön
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>

          {/* Sol: Görsel */}
          <div>
            <div style={{
              height: '460px', borderRadius: '24px', overflow: 'hidden',
              backgroundImage: `url(${getHaliResim(hali)})`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              boxShadow: '0 8px 32px rgba(109,12,12,0.12)'
            }} />
          </div>

          {/* Sağ: Bilgiler */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{
              display: 'inline-block', background: '#fdf6f6', color: '#6D0C0C',
              padding: '4px 14px', borderRadius: '20px', fontSize: '13px',
              fontWeight: '600', border: '1px solid #f0e8e8', marginBottom: '16px'
            }}>
              {hali.desen}
            </div>

            <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#1a1a1a', margin: '0 0 16px' }}>
              {hali.ad}
            </h1>

            <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px' }}>
              {hali.aciklama || 'Özenle seçilmiş, kaliteli malzemelerden üretilmiş eşsiz halı koleksiyonumuzdan.'}
            </p>

            {/* Özellikler */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '28px'
            }}>
              {[
                { etiket: 'Boyut', deger: hali.boyut },
                { etiket: 'Renk', deger: hali.renk },
                { etiket: 'Desen', deger: hali.desen },
                { etiket: 'Stok', deger: `${hali.stok} adet` },
              ].map((o, i) => (
                <div key={i} style={{
                  background: 'white', padding: '14px 18px', borderRadius: '12px',
                  border: '1px solid #f0e8e8'
                }}>
                  <div style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>{o.etiket}</div>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: '#1a1a1a' }}>{o.deger}</div>
                </div>
              ))}
            </div>

            {/* Fiyat */}
            <div style={{ fontSize: '40px', fontWeight: '800', color: '#6D0C0C', marginBottom: '24px' }}>
              {Number(hali.fiyat).toLocaleString('tr-TR')} ₺
            </div>

            {/* Adet seçici */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#555' }}>Adet:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid #f0e8e8', borderRadius: '10px', overflow: 'hidden' }}>
                <button onClick={() => setAdet(a => Math.max(1, a - 1))} style={{
                  padding: '8px 16px', background: 'white', border: 'none',
                  cursor: 'pointer', fontSize: '18px', color: '#6D0C0C', fontWeight: '600'
                }}>−</button>
                <span style={{ padding: '8px 20px', fontSize: '16px', fontWeight: '600', background: '#fdf6f6' }}>{adet}</span>
                <button onClick={() => setAdet(a => Math.min(hali.stok, a + 1))} style={{
                  padding: '8px 16px', background: 'white', border: 'none',
                  cursor: 'pointer', fontSize: '18px', color: '#6D0C0C', fontWeight: '600'
                }}>+</button>
              </div>
              <span style={{ fontSize: '13px', color: '#888' }}>Toplam: {(Number(hali.fiyat) * adet).toLocaleString('tr-TR')} ₺</span>
            </div>

            {/* Sepete eklendi bildirimi */}
            {sepetMesaj && (
              <div style={{
                padding: '12px 16px', borderRadius: '10px', marginBottom: '16px',
                background: '#fffbeb', color: '#92400e',
                border: '1px solid #fde68a',
                fontSize: '14px', fontWeight: '500',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                fontFamily: "'DM Sans', sans-serif",
              }}>
                <span>✓ Sepete eklendi</span>
                <button onClick={() => navigate('/sepet')} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#6D0C0C', fontSize: '13px', fontWeight: '600',
                  textDecoration: 'underline', padding: 0,
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  Sepete Git →
                </button>
              </div>
            )}

            {/* Sipariş mesajı */}
            {mesaj && (
              <div style={{
                padding: '12px 16px', borderRadius: '10px', marginBottom: '16px',
                background: siparisDurum === 'basarili' ? '#f0fdf4' : '#fff1f2',
                color: siparisDurum === 'basarili' ? '#16a34a' : '#e11d48',
                border: `1px solid ${siparisDurum === 'basarili' ? '#bbf7d0' : '#fecdd3'}`,
                fontSize: '14px', fontWeight: '500',
                fontFamily: "'DM Sans', sans-serif",
              }}>
                {siparisDurum === 'basarili' ? '✓ ' : '✕ '}{mesaj}
              </div>
            )}

            {/* Butonlar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button onClick={handleSepeteEkle} disabled={hali.stok === 0} style={{
                width: '100%', padding: '15px',
                background: hali.stok > 0 ? '#C9A84C' : '#ccc',
                color: '#0D0503', border: 'none', borderRadius: '2px',
                fontSize: '12px', fontWeight: '600',
                letterSpacing: '0.14em', textTransform: 'uppercase',
                cursor: hali.stok > 0 ? 'pointer' : 'not-allowed',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'background 0.25s ease',
              }}
              onMouseEnter={e => hali.stok > 0 && (e.currentTarget.style.background = '#E0BA55')}
              onMouseLeave={e => hali.stok > 0 && (e.currentTarget.style.background = '#C9A84C')}
              >
                {hali.stok > 0 ? 'Sepete Ekle' : 'Stokta Yok'}
              </button>

              <button onClick={handleSatinAl} disabled={hali.stok === 0} style={{
                width: '100%', padding: '15px',
                background: hali.stok > 0 ? '#6D0C0C' : '#ccc',
                color: 'white', border: 'none', borderRadius: '2px',
                fontSize: '12px', fontWeight: '600',
                letterSpacing: '0.14em', textTransform: 'uppercase',
                cursor: hali.stok > 0 ? 'pointer' : 'not-allowed',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'background 0.25s ease',
              }}
              onMouseEnter={e => hali.stok > 0 && (e.currentTarget.style.background = '#8B1010')}
              onMouseLeave={e => hali.stok > 0 && (e.currentTarget.style.background = '#6D0C0C')}
              >
                {hali.stok > 0 ? 'Hemen Satın Al' : 'Stokta Yok'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HaliDetay;