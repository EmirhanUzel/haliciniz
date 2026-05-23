import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { siparisAPI } from '../services/api';
import { getHaliResim } from '../utils/resim';

const DURUM_STIL = {
  BEKLEMEDE:      { bg: '#fffbeb', color: '#92400e', border: '#fde68a', etiket: 'Beklemede' },
  ONAYLANDI:      { bg: '#eff6ff', color: '#1e40af', border: '#bfdbfe', etiket: 'Onaylandı' },
  KARGODA:        { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0', etiket: 'Kargoda' },
  TESLIM_EDILDI:  { bg: '#f0fdf4', color: '#15803d', border: '#86efac', etiket: 'Teslim Edildi' },
  IPTAL:          { bg: '#fff1f2', color: '#be123c', border: '#fecdd3', etiket: 'İptal' },
};

const Siparislerim = () => {
  const { kullanici } = useAuth();
  const navigate = useNavigate();
  const [siparisler, setSiparisler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    if (!kullanici) { navigate('/'); return; }
    const istek = kullanici.rol === 'ADMIN'
      ? siparisAPI.tumSiparisler()
      : siparisAPI.siparislerim(kullanici.id);
    istek
      .then(r => setSiparisler(r.data))
      .catch(err => console.error(err))
      .finally(() => setYukleniyor(false));
  }, [kullanici]);

  if (yukleniyor) return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '72px' }}>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#aaa', letterSpacing: '0.1em' }}>Yükleniyor...</p>
    </div>
  );

  if (siparisler.length === 0) return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: '72px' }}>
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ marginBottom: '24px', opacity: 0.2 }}>
        <rect x="12" y="8" width="40" height="48" rx="4" stroke="#6D0C0C" strokeWidth="2.5" fill="none"/>
        <line x1="22" y1="22" x2="42" y2="22" stroke="#6D0C0C" strokeWidth="2" strokeLinecap="round"/>
        <line x1="22" y1="32" x2="42" y2="32" stroke="#6D0C0C" strokeWidth="2" strokeLinecap="round"/>
        <line x1="22" y1="42" x2="34" y2="42" stroke="#6D0C0C" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', color: '#1a1a1a', marginBottom: '8px' }}>
        {kullanici?.rol === 'ADMIN' ? 'Henüz sipariş yok' : 'Henüz siparişiniz yok'}
      </p>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#888', marginBottom: '32px' }}>
        {kullanici?.rol === 'ADMIN' ? 'Daha kimse sipariş vermedi' : 'Koleksiyona göz atın ve ilk siparişinizi verin'}
      </p>
      {kullanici?.rol !== 'ADMIN' && (
        <button onClick={() => navigate('/')} style={{
          padding: '12px 32px', background: '#6D0C0C', color: 'white',
          border: 'none', borderRadius: '2px', cursor: 'pointer',
          fontSize: '12px', fontWeight: '600', letterSpacing: '0.12em',
          textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
        }}>
          Koleksiyona Git
        </button>
      )}
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', paddingTop: '72px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px' }}>

        {/* Başlık */}
        <div style={{ marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <div style={{ width: '20px', height: '1px', background: '#C9A84C' }} />
            <span style={{ fontSize: '10px', letterSpacing: '0.25em', color: '#C9A84C', textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif" }}>
              Hesabım
            </span>
          </div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '32px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
            {kullanici?.rol === 'ADMIN' ? 'Tüm Siparişler' : 'Siparişlerim'}
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: '400', color: '#888', marginLeft: '12px' }}>
              ({siparisler.length} sipariş)
            </span>
          </h1>
        </div>

        {/* Sipariş listesi */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {siparisler.map(siparis => {
            const durum = DURUM_STIL[siparis.durum] || DURUM_STIL.BEKLEMEDE;
            const tarih = new Date(siparis.siparisZamani).toLocaleDateString('tr-TR', {
              day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
            });

            return (
              <div key={siparis.id} style={{
                background: 'white', borderRadius: '16px',
                border: '1px solid #f0e8e8', padding: '24px',
                display: 'grid', gridTemplateColumns: '80px 1fr auto',
                gap: '20px', alignItems: 'center',
                transition: 'box-shadow 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(109,12,12,0.07)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                {/* Görsel */}
                <div
                  onClick={() => navigate(`/hali/${siparis.hali?.id}`)}
                  style={{
                    height: '72px', borderRadius: '10px',
                    backgroundImage: `url(${getHaliResim(siparis.hali)})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    cursor: 'pointer', border: '1px solid #f0e8e8',
                  }}
                />

                {/* Bilgiler */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                    <h3
                      onClick={() => navigate(`/hali/${siparis.hali?.id}`)}
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: '19px', fontWeight: '600',
                        color: '#1a1a1a', margin: 0, cursor: 'pointer',
                      }}
                    >
                      {siparis.hali?.ad}
                    </h3>
                    <span style={{
                      padding: '3px 10px', borderRadius: '20px', fontSize: '11.5px',
                      fontFamily: "'DM Sans', sans-serif", fontWeight: '500',
                      background: durum.bg, color: durum.color, border: `1px solid ${durum.border}`,
                    }}>
                      {durum.etiket}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    {kullanici?.rol === 'ADMIN' && (
                      <>
                        <span style={{ fontSize: '13px', color: '#6D0C0C', fontFamily: "'DM Sans', sans-serif", fontWeight: '600' }}>
                          {siparis.kullanici?.ad} {siparis.kullanici?.soyad}
                        </span>
                        <span style={{ fontSize: '13px', color: '#bbb', fontFamily: "'DM Sans', sans-serif" }}>·</span>
                      </>
                    )}
                    <span style={{ fontSize: '13px', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>
                      {siparis.adet} adet
                    </span>
                    <span style={{ fontSize: '13px', color: '#bbb', fontFamily: "'DM Sans', sans-serif" }}>·</span>
                    <span style={{ fontSize: '13px', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>
                      {tarih}
                    </span>
                    <span style={{ fontSize: '13px', color: '#bbb', fontFamily: "'DM Sans', sans-serif" }}>·</span>
                    <span style={{ fontSize: '13px', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>
                      Sipariş #{siparis.id}
                    </span>
                  </div>
                </div>

                {/* Fiyat */}
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '22px', fontWeight: '600', color: '#6D0C0C',
                  }}>
                    {Number(siparis.toplamFiyat).toLocaleString('tr-TR')} ₺
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Siparislerim;
