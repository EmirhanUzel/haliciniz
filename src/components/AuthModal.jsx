import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAuthModal } from '../context/AuthModalContext';
import { authAPI } from '../services/api';

const inputStyle = {
  width: '100%', padding: '11px 14px',
  border: '1.5px solid #f0e8e8', borderRadius: '6px',
  fontSize: '14px', outline: 'none',
  boxSizing: 'border-box', transition: 'border-color 0.2s ease',
  fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a',
  background: '#fdfafa',
};

const labelStyle = {
  display: 'block', fontSize: '11.5px', fontWeight: '500',
  color: '#555', marginBottom: '6px',
  letterSpacing: '0.06em', textTransform: 'uppercase',
  fontFamily: "'DM Sans', sans-serif",
};

const AuthModal = () => {
  const { acik, sekme, setSekme, kapat } = useAuthModal();
  const { girisYap } = useAuth();

  const [girisForm, setGirisForm] = useState({ email: '', sifre: '' });
  const [kayitForm, setKayitForm] = useState({ ad: '', soyad: '', email: '', sifre: '' });
  const [hata, setHata] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);
  const [gorunen, setGorunen] = useState(false);

  // Açılış/kapanış animasyonu
  useEffect(() => {
    if (acik) {
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => setGorunen(true));
    } else {
      setGorunen(false);
      const t = setTimeout(() => { document.body.style.overflow = ''; }, 300);
      return () => clearTimeout(t);
    }
  }, [acik]);

  // Sekme değişince hata temizle
  useEffect(() => { setHata(''); }, [sekme]);

  if (!acik) return null;

  const handleGiris = async (e) => {
    e.preventDefault();
    setYukleniyor(true); setHata('');
    try {
      const res = await authAPI.girisYap(girisForm);
      girisYap(res.data.token, { id: res.data.id, email: res.data.email, rol: res.data.rol });
      kapat();
      setGirisForm({ email: '', sifre: '' });
    } catch {
      setHata('Email veya şifre hatalı.');
    } finally {
      setYukleniyor(false);
    }
  };

  const handleKayit = async (e) => {
    e.preventDefault();
    setYukleniyor(true); setHata('');
    try {
      const res = await authAPI.kayitOl(kayitForm);
      girisYap(res.data.token, { id: res.data.id, email: res.data.email, rol: res.data.rol });
      kapat();
      setKayitForm({ ad: '', soyad: '', email: '', sifre: '' });
    } catch {
      setHata('Kayıt sırasında hata oluştu. Email zaten kullanımda olabilir.');
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: translateY(-16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* Backdrop */}
      <div
        onClick={kapat}
        style={{
          position: 'fixed', inset: 0, zIndex: 500,
          background: 'rgba(13,5,3,0.6)',
          backdropFilter: 'blur(4px)',
          opacity: gorunen ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Modal kart */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 501,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px', pointerEvents: 'none',
      }}>
        <div style={{
          background: 'white', borderRadius: '16px',
          width: '100%', maxWidth: '420px',
          boxShadow: '0 24px 64px rgba(13,5,3,0.18)',
          pointerEvents: 'auto',
          animation: gorunen ? 'modalIn 0.3s cubic-bezier(0.4,0,0.2,1) both' : 'none',
          overflow: 'hidden',
        }}>

          {/* Üst dekoratif şerit */}
          <div style={{ height: '4px', background: 'linear-gradient(90deg, #6D0C0C, #C9A84C, #6D0C0C)' }} />

          <div style={{ padding: '32px 36px 36px' }}>

            {/* Başlık + Kapat */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '28px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <div style={{ width: '16px', height: '1px', background: '#C9A84C' }} />
                  <span style={{ fontSize: '10px', letterSpacing: '0.25em', color: '#C9A84C', textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif" }}>
                    HalıSatış
                  </span>
                </div>
                <h2 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '26px', fontWeight: '600',
                  color: '#1a0505', margin: 0,
                }}>
                  {sekme === 'giris' ? 'Tekrar Hoş Geldiniz' : 'Hesap Oluşturun'}
                </h2>
              </div>
              <button onClick={kapat} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#bbb', fontSize: '20px', lineHeight: 1,
                padding: '4px', transition: 'color 0.2s',
                fontFamily: 'sans-serif',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#6D0C0C'}
              onMouseLeave={e => e.currentTarget.style.color = '#bbb'}
              >
                ✕
              </button>
            </div>

            {/* Sekme */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              border: '1.5px solid #f0e8e8', borderRadius: '8px',
              overflow: 'hidden', marginBottom: '28px',
            }}>
              {[['giris', 'Giriş Yap'], ['kayit', 'Kayıt Ol']].map(([s, etiket]) => (
                <button key={s} onClick={() => setSekme(s)} style={{
                  padding: '10px',
                  background: sekme === s ? '#6D0C0C' : 'transparent',
                  color: sekme === s ? 'white' : '#888',
                  border: 'none', cursor: 'pointer',
                  fontSize: '12px', fontWeight: '600',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  fontFamily: "'DM Sans', sans-serif",
                  transition: 'all 0.2s ease',
                }}>
                  {etiket}
                </button>
              ))}
            </div>

            {/* Hata */}
            {hata && (
              <div style={{
                background: '#fff1f2', border: '1px solid #fecdd3',
                borderRadius: '8px', padding: '10px 14px',
                color: '#e11d48', marginBottom: '20px',
                fontSize: '13px', fontFamily: "'DM Sans', sans-serif",
              }}>
                {hata}
              </div>
            )}

            {/* Giriş Formu */}
            {sekme === 'giris' && (
              <form onSubmit={handleGiris}>
                <div style={{ marginBottom: '14px' }}>
                  <label style={labelStyle}>Email</label>
                  <input type="email" placeholder="ornek@email.com"
                    style={inputStyle} value={girisForm.email}
                    onChange={e => setGirisForm({ ...girisForm, email: e.target.value })}
                    onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                    onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                    required
                  />
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={labelStyle}>Şifre</label>
                  <input type="password" placeholder="••••••••"
                    style={inputStyle} value={girisForm.sifre}
                    onChange={e => setGirisForm({ ...girisForm, sifre: e.target.value })}
                    onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                    onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                    required
                  />
                </div>
                <button type="submit" disabled={yukleniyor} style={{
                  width: '100%', padding: '13px',
                  background: yukleniyor ? '#9B4444' : '#6D0C0C',
                  color: 'white', border: 'none', borderRadius: '2px',
                  fontSize: '12px', fontWeight: '600',
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                  fontFamily: "'DM Sans', sans-serif",
                  cursor: yukleniyor ? 'not-allowed' : 'pointer',
                  transition: 'background 0.25s ease',
                }}
                onMouseEnter={e => !yukleniyor && (e.currentTarget.style.background = '#8B1010')}
                onMouseLeave={e => !yukleniyor && (e.currentTarget.style.background = '#6D0C0C')}
                >
                  {yukleniyor ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                </button>
                <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '13px', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>
                  Hesabın yok mu?{' '}
                  <button type="button" onClick={() => setSekme('kayit')} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#6D0C0C', fontWeight: '600', fontSize: '13px',
                    fontFamily: "'DM Sans', sans-serif", padding: 0,
                  }}>
                    Kayıt Ol
                  </button>
                </p>
              </form>
            )}

            {/* Kayıt Formu */}
            {sekme === 'kayit' && (
              <form onSubmit={handleKayit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                  <div>
                    <label style={labelStyle}>Ad</label>
                    <input type="text" placeholder="Ad"
                      style={inputStyle} value={kayitForm.ad}
                      onChange={e => setKayitForm({ ...kayitForm, ad: e.target.value })}
                      onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                      onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                      required
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Soyad</label>
                    <input type="text" placeholder="Soyad"
                      style={inputStyle} value={kayitForm.soyad}
                      onChange={e => setKayitForm({ ...kayitForm, soyad: e.target.value })}
                      onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                      onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                      required
                    />
                  </div>
                </div>
                <div style={{ marginBottom: '14px' }}>
                  <label style={labelStyle}>Email</label>
                  <input type="email" placeholder="ornek@email.com"
                    style={inputStyle} value={kayitForm.email}
                    onChange={e => setKayitForm({ ...kayitForm, email: e.target.value })}
                    onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                    onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                    required
                  />
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={labelStyle}>Şifre</label>
                  <input type="password" placeholder="••••••••"
                    style={inputStyle} value={kayitForm.sifre}
                    onChange={e => setKayitForm({ ...kayitForm, sifre: e.target.value })}
                    onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                    onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                    required
                  />
                </div>
                <button type="submit" disabled={yukleniyor} style={{
                  width: '100%', padding: '13px',
                  background: yukleniyor ? '#9B4444' : '#C9A84C',
                  color: yukleniyor ? 'white' : '#0D0503',
                  border: 'none', borderRadius: '2px',
                  fontSize: '12px', fontWeight: '600',
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                  fontFamily: "'DM Sans', sans-serif",
                  cursor: yukleniyor ? 'not-allowed' : 'pointer',
                  transition: 'background 0.25s ease',
                }}
                onMouseEnter={e => !yukleniyor && (e.currentTarget.style.background = '#E0BA55')}
                onMouseLeave={e => !yukleniyor && (e.currentTarget.style.background = '#C9A84C')}
                >
                  {yukleniyor ? 'Kayıt olunuyor...' : 'Kayıt Ol'}
                </button>
                <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '13px', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>
                  Zaten hesabın var mı?{' '}
                  <button type="button" onClick={() => setSekme('giris')} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: '#6D0C0C', fontWeight: '600', fontSize: '13px',
                    fontFamily: "'DM Sans', sans-serif", padding: 0,
                  }}>
                    Giriş Yap
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
