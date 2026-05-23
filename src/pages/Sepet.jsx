import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSepet } from '../context/SepetContext';
import { useAuth } from '../context/AuthContext';
import { useAuthModal } from '../context/AuthModalContext';
import { getHaliResim } from '../utils/resim';


const Sepet = () => {
  const navigate = useNavigate();
  const { kullanici } = useAuth();
  const { ac: modalAc } = useAuthModal();
  const { sepet, yukleniyor, sepettenCikar, adetGuncelle, sepetiTemizle, siparisOlustur, toplamFiyat } = useSepet();
  const [siparisDurum, setSiparisDurum] = useState(''); // '' | 'yukleniyor' | 'basarili' | 'hata'
  const [hataMesaj, setHataMesaj] = useState('');

  const handleSiparisOlustur = async () => {
    if (!kullanici) { modalAc('giris'); return; }
    setSiparisDurum('yukleniyor');
    try {
      await siparisOlustur();
      setSiparisDurum('basarili');
    } catch (err) {
      setHataMesaj(err?.response?.data?.message || 'Sipariş oluşturulurken bir hata oluştu.');
      setSiparisDurum('hata');
    }
  };

  const kdv = toplamFiyat * 0.2;
  const genelToplam = toplamFiyat;

  if (yukleniyor) return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '72px' }}>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#aaa', letterSpacing: '0.1em' }}>
        Yükleniyor...
      </p>
    </div>
  );

  if (sepet.length === 0) return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '72px' }}>
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '24px', opacity: 0.25 }}>
        <path d="M8 8h6l8 32h28l6-24H18" stroke="#6D0C0C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="28" cy="52" r="3" fill="#6D0C0C"/>
        <circle cx="44" cy="52" r="3" fill="#6D0C0C"/>
      </svg>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', color: '#1a1a1a', marginBottom: '8px' }}>
        Sepetiniz Boş
      </p>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#888', marginBottom: '32px' }}>
        Koleksiyondan beğendiğiniz halıları sepete ekleyin
      </p>
      <button onClick={() => navigate('/')} style={{
        padding: '12px 32px', background: '#6D0C0C', color: 'white',
        border: 'none', borderRadius: '2px', cursor: 'pointer',
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.12em',
        textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
      }}>
        Koleksiyona Git
      </button>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', paddingTop: '72px' }}>
      <style>{`
        .sepet-cikar:hover { color: #e11d48 !important; }
        .sepet-devam:hover { background: #8B1010 !important; }
        .sepet-temizle:hover { background: #fff0f0 !important; }
      `}</style>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 24px' }}>

        {/* Başlık */}
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
              <div style={{ width: '24px', height: '1px', background: '#C9A84C' }} />
              <span style={{ fontSize: '10.5px', letterSpacing: '0.25em', color: '#C9A84C', textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif" }}>
                Alışveriş
              </span>
            </div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '38px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
              Sepetim
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: '400', color: '#888', marginLeft: '12px' }}>
                ({sepet.length} ürün)
              </span>
            </h1>
          </div>
          <button onClick={() => navigate('/')} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#6D0C0C', fontSize: '13px', fontWeight: '500',
            fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            ← Alışverişe Devam Et
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px', alignItems: 'start' }}>

          {/* Sol: Ürünler */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {sepet.map(({ hali, adet }) => (
              <div key={hali.id} style={{
                background: 'white', borderRadius: '16px',
                border: '1px solid #f0e8e8',
                display: 'grid', gridTemplateColumns: '120px 1fr auto',
                gap: '20px', alignItems: 'center',
                padding: '20px', transition: 'box-shadow 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(109,12,12,0.08)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                {/* Görsel */}
                <div
                  onClick={() => navigate(`/hali/${hali.id}`)}
                  style={{
                    height: '100px', borderRadius: '10px', overflow: 'hidden',
                    backgroundImage: `url(${getHaliResim(hali)})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    cursor: 'pointer', flexShrink: 0,
                  }}
                />

                {/* Bilgiler */}
                <div>
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '6px' }}>
                    {[hali.boyut, hali.renk].map((tag, i) => (
                      <span key={i} style={{
                        background: '#fdf6f6', color: '#6D0C0C',
                        padding: '2px 10px', borderRadius: '20px',
                        fontSize: '11px', border: '1px solid #f0e8e8',
                        fontFamily: "'DM Sans', sans-serif",
                      }}>{tag}</span>
                    ))}
                  </div>
                  <h3
                    onClick={() => navigate(`/hali/${hali.id}`)}
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '20px', fontWeight: '600',
                      color: '#1a1a1a', margin: '0 0 4px', cursor: 'pointer',
                    }}
                  >
                    {hali.ad}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#888', fontFamily: "'DM Sans', sans-serif", margin: 0 }}>
                    Birim: {Number(hali.fiyat).toLocaleString('tr-TR')} ₺
                  </p>

                  {/* Adet kontrolü */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px' }}>
                    <div style={{
                      display: 'flex', alignItems: 'center',
                      border: '1.5px solid #f0e8e8', borderRadius: '8px', overflow: 'hidden',
                    }}>
                      <button onClick={() => adetGuncelle(hali.id, adet - 1)} style={{
                        padding: '6px 13px', background: 'white', border: 'none',
                        cursor: 'pointer', fontSize: '16px', color: '#6D0C0C', fontWeight: '600',
                        fontFamily: "'DM Sans', sans-serif",
                      }}>−</button>
                      <span style={{
                        padding: '6px 16px', fontSize: '14px', fontWeight: '600',
                        background: '#fdf6f6', color: '#1a1a1a',
                        fontFamily: "'DM Sans', sans-serif",
                      }}>{adet}</span>
                      <button onClick={() => adetGuncelle(hali.id, adet + 1)} style={{
                        padding: '6px 13px', background: 'white', border: 'none',
                        cursor: 'pointer', fontSize: '16px', color: '#6D0C0C', fontWeight: '600',
                        fontFamily: "'DM Sans', sans-serif",
                      }}>+</button>
                    </div>
                    <button className="sepet-cikar" onClick={() => sepettenCikar(hali.id)} style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: '12px', color: '#bbb',
                      letterSpacing: '0.05em', fontFamily: "'DM Sans', sans-serif",
                      transition: 'color 0.2s ease',
                    }}>
                      Kaldır
                    </button>
                  </div>
                </div>

                {/* Fiyat */}
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '24px', fontWeight: '600', color: '#6D0C0C',
                  }}>
                    {(Number(hali.fiyat) * adet).toLocaleString('tr-TR')} ₺
                  </div>
                </div>
              </div>
            ))}

            {/* Sepetin altı */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
              <button className="sepet-temizle" onClick={sepetiTemizle} style={{
                padding: '8px 18px', background: 'white',
                color: '#e11d48', border: '1px solid #fecdd3',
                borderRadius: '8px', cursor: 'pointer',
                fontSize: '12px', fontFamily: "'DM Sans', sans-serif",
                transition: 'background 0.2s ease',
              }}>
                Sepeti Temizle
              </button>
            </div>
          </div>

          {/* Sağ: Özet */}
          <div style={{
            background: 'white', borderRadius: '16px',
            border: '1px solid #f0e8e8', padding: '32px',
            position: 'sticky', top: '96px',
          }}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '22px', fontWeight: '600',
              color: '#1a1a1a', margin: '0 0 24px',
            }}>
              Sipariş Özeti
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#666', fontFamily: "'DM Sans', sans-serif" }}>
                  Ara Toplam ({sepet.reduce((a, i) => a + i.adet, 0)} ürün)
                </span>
                <span style={{ fontSize: '14px', fontWeight: '500', color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}>
                  {toplamFiyat.toLocaleString('tr-TR')} ₺
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#666', fontFamily: "'DM Sans', sans-serif" }}>Kargo</span>
                <span style={{ fontSize: '14px', color: '#16a34a', fontFamily: "'DM Sans', sans-serif", fontWeight: '500' }}>Ücretsiz</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '14px', color: '#666', fontFamily: "'DM Sans', sans-serif" }}>KDV (%20)</span>
                <span style={{ fontSize: '14px', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>
                  {kdv.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺
                </span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #f0e8e8', paddingTop: '20px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '15px', fontWeight: '600', color: '#1a1a1a', fontFamily: "'DM Sans', sans-serif" }}>
                  Genel Toplam
                </span>
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '28px', fontWeight: '700', color: '#6D0C0C',
                }}>
                  {genelToplam.toLocaleString('tr-TR')} ₺
                </span>
              </div>
            </div>

            {siparisDurum === 'basarili' ? (
              <div style={{
                padding: '20px', background: '#f0fdf4',
                border: '1px solid #bbf7d0', borderRadius: '8px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '28px', marginBottom: '8px' }}>✓</div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '18px', color: '#166534', margin: '0 0 4px' }}>
                  Siparişiniz Alındı!
                </p>
                <p style={{ fontSize: '12px', color: '#16a34a', fontFamily: "'DM Sans', sans-serif", margin: '0 0 16px' }}>
                  En kısa sürede işleme alınacaktır.
                </p>
                <button onClick={() => navigate('/')} style={{
                  padding: '9px 24px', background: '#16a34a', color: 'white',
                  border: 'none', borderRadius: '2px', cursor: 'pointer',
                  fontSize: '11px', fontWeight: '600', letterSpacing: '0.12em',
                  textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
                }}>
                  Alışverişe Devam Et
                </button>
              </div>
            ) : (
              <>
                {siparisDurum === 'hata' && (
                  <div style={{
                    padding: '12px', background: '#fff1f2',
                    border: '1px solid #fecdd3', borderRadius: '8px',
                    fontSize: '13px', color: '#e11d48', marginBottom: '12px',
                    fontFamily: "'DM Sans', sans-serif",
                  }}>
                    {hataMesaj}
                  </div>
                )}
                <button
                  className="sepet-devam"
                  onClick={handleSiparisOlustur}
                  disabled={siparisDurum === 'yukleniyor'}
                  style={{
                    width: '100%', padding: '15px',
                    background: siparisDurum === 'yukleniyor' ? '#9B4444' : '#6D0C0C',
                    color: 'white', border: 'none', borderRadius: '2px',
                    cursor: siparisDurum === 'yukleniyor' ? 'not-allowed' : 'pointer',
                    fontSize: '12px', fontWeight: '600',
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    fontFamily: "'DM Sans', sans-serif",
                    transition: 'background 0.25s ease',
                  }}>
                  {siparisDurum === 'yukleniyor' ? 'İşleniyor...' : !kullanici ? 'Giriş Yaparak Sipariş Ver' : 'Siparişi Tamamla'}
                </button>
                <p style={{
                  fontSize: '11.5px', color: '#aaa', textAlign: 'center',
                  marginTop: '14px', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6,
                }}>
                  Güvenli ödeme · SSL korumalı
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sepet;
