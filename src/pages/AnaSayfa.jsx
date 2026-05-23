import { useEffect, useState } from 'react';
import { haliAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { getHaliResim } from '../utils/resim';

const HeroOrnament = () => {
  const dots = Array.from({ length: 8 }, (_, i) => {
    const rad = (i * 45 - 90) * (Math.PI / 180);
    return { x: 110 + 68 * Math.cos(rad), y: 110 + 68 * Math.sin(rad) };
  });
  return (
    <svg width="260" height="260" viewBox="0 0 220 220" fill="none">
      <polygon points="110,12 208,110 110,208 12,110"
        stroke="rgba(201,168,76,0.3)" strokeWidth="1" fill="rgba(201,168,76,0.02)" />
      <polygon points="110,44 166,110 110,176 54,110"
        stroke="rgba(201,168,76,0.4)" strokeWidth="0.8" fill="rgba(201,168,76,0.03)" />
      <polygon points="110,72 138,110 110,148 82,110"
        stroke="rgba(201,168,76,0.5)" strokeWidth="0.8" fill="rgba(201,168,76,0.04)" />
      <circle cx="110" cy="110" r="45" stroke="rgba(201,168,76,0.3)" strokeWidth="0.7" fill="none" />
      <circle cx="110" cy="110" r="22" stroke="rgba(201,168,76,0.45)" strokeWidth="0.7" fill="rgba(201,168,76,0.04)" />
      <line x1="110" y1="12" x2="110" y2="208" stroke="rgba(201,168,76,0.12)" strokeWidth="0.5" />
      <line x1="12" y1="110" x2="208" y2="110" stroke="rgba(201,168,76,0.12)" strokeWidth="0.5" />
      <line x1="34" y1="34" x2="186" y2="186" stroke="rgba(201,168,76,0.08)" strokeWidth="0.5" />
      <line x1="186" y1="34" x2="34" y2="186" stroke="rgba(201,168,76,0.08)" strokeWidth="0.5" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="3.5" fill="rgba(201,168,76,0.6)" />
      ))}
      <circle cx="110" cy="110" r="6" fill="none" stroke="rgba(201,168,76,0.7)" strokeWidth="1" />
      <circle cx="110" cy="110" r="2.5" fill="#C9A84C" />
    </svg>
  );
};


const AnaSayfa = () => {
  const [halilar, setHalilar] = useState([]);
  const [filtrelenmis, setFiltrelenmis] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [filtre, setFiltre] = useState({ renk: '', boyut: '', minFiyat: '', maxFiyat: '' });
  const navigate = useNavigate();

  useEffect(() => {
    haliAPI.hepsiniGetir()
      .then((res) => { setHalilar(res.data); setFiltrelenmis(res.data); })
      .catch((err) => console.error(err))
      .finally(() => setYukleniyor(false));
  }, []);

  

  useEffect(() => {
    let sonuc = [...halilar];
    if (filtre.renk) sonuc = sonuc.filter(h => h.renk.toLowerCase().includes(filtre.renk.toLowerCase()));
    if (filtre.boyut) sonuc = sonuc.filter(h => h.boyut.toLowerCase().includes(filtre.boyut.toLowerCase()));
    if (filtre.minFiyat) sonuc = sonuc.filter(h => Number(h.fiyat) >= Number(filtre.minFiyat));
    if (filtre.maxFiyat) sonuc = sonuc.filter(h => Number(h.fiyat) <= Number(filtre.maxFiyat));
    setFiltrelenmis(sonuc);
  }, [filtre, halilar]);

  const filtreTemizle = () => setFiltre({ renk: '', boyut: '', minFiyat: '', maxFiyat: '' });

  const aktifFiltre = filtre.renk || filtre.boyut || filtre.minFiyat || filtre.maxFiyat;

  const scrollToKoleksiyon = () => {
    document.getElementById('koleksiyon')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (yukleniyor) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
      <p style={{ color: '#888', fontSize: '16px' }}>Yükleniyor...</p>
    </div>
  );

  const inputStyle = {
    padding: '10px 14px', borderRadius: '10px',
    border: '1.5px solid #f0e8e8', fontSize: '14px',
    color: '#1a1a1a', background: 'white',
    outline: 'none',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6' }}>
      <style>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes ornamentSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .hero-cta-primary:hover { background: #E0BA55 !important; }
        .hero-cta-secondary:hover { background: rgba(247,240,230,0.08) !important; border-color: rgba(247,240,230,0.5) !important; }
      `}</style>

      {/* Hero */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>

        {/* Sol: Tipografi + CTA */}
        <div style={{
          background: '#0D0503',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '140px 64px 80px',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Subtle radial glow */}
          <div style={{
            position: 'absolute', top: '-10%', left: '-20%',
            width: '70%', height: '60%',
            background: 'radial-gradient(ellipse at center, rgba(109,12,12,0.35) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{ position: 'relative', animation: 'heroFadeUp 0.8s cubic-bezier(0.4,0,0.2,1) 0.1s both' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
              <div style={{ width: '28px', height: '1px', background: '#C9A84C' }} />
              <span style={{
                fontSize: '10.5px', letterSpacing: '0.28em', color: '#C9A84C',
                textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
              }}>
                El Dokuma · Koleksiyon 2025
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(50px, 4.8vw, 78px)',
              fontWeight: '600', lineHeight: 1.05,
              color: '#F7F0E6', margin: '0 0 24px',
              letterSpacing: '-0.01em',
            }}>
              Anadolu'nun<br />
              Ruhunu<br />
              <em style={{ color: '#C9A84C', fontStyle: 'italic' }}>Evinize</em><br />
              Taşıyın
            </h1>

            <p style={{
              fontSize: '15px', color: 'rgba(247,240,230,0.5)',
              margin: '0 0 40px', lineHeight: 1.75,
              fontFamily: "'DM Sans', sans-serif", maxWidth: '340px',
              fontWeight: '300',
            }}>
              El dokuması özel tasarımlar, yüzyıllık ustalık ve modern estetik bir arada.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button onClick={scrollToKoleksiyon} className="hero-cta-primary" style={{
                padding: '14px 36px', background: '#C9A84C', color: '#0D0503',
                border: 'none', borderRadius: '2px', cursor: 'pointer',
                fontSize: '11.5px', fontWeight: '600', letterSpacing: '0.14em',
                textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
                transition: 'background 0.25s ease',
              }}>
                Keşfet
              </button>
              <button onClick={scrollToKoleksiyon} className="hero-cta-secondary" style={{
                padding: '13px 36px', background: 'transparent', color: '#F7F0E6',
                border: '1px solid rgba(247,240,230,0.2)', borderRadius: '2px', cursor: 'pointer',
                fontSize: '11.5px', fontWeight: '400', letterSpacing: '0.12em',
                textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
                transition: 'all 0.25s ease',
              }}>
                Koleksiyona Bak
              </button>
            </div>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex', gap: '40px', marginTop: '60px',
            paddingTop: '36px', borderTop: '1px solid rgba(247,240,230,0.07)',
            animation: 'heroFadeUp 0.8s cubic-bezier(0.4,0,0.2,1) 0.3s both',
          }}>
            {[['500+','Ürün Çeşidi'],['10K+','Mutlu Müşteri'],['25+','Yıllık Deneyim']].map(([n, l], i) => (
              <div key={i}>
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '30px', fontWeight: '600',
                  color: '#F7F0E6', lineHeight: 1,
                }}>{n}</div>
                <div style={{
                  fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase',
                  color: 'rgba(247,240,230,0.3)', marginTop: '5px',
                  fontFamily: "'DM Sans', sans-serif",
                }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sağ: Dekoratif görsel */}
        <div style={{
          background: '#6D0C0C', position: 'relative',
          overflow: 'hidden', minHeight: '100vh',
        }}>
          {/* Halı doku fotoğrafı */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(https://images.unsplash.com/photo-1600166898405-da9535204843?w=1200)`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: 0.25,
            animation: 'heroFadeIn 1.2s ease 0.4s both',
          }} />
          {/* Degradé örtüsü */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(160deg, rgba(109,12,12,0.75) 0%, rgba(13,5,3,0.55) 100%)',
          }} />
          {/* Çapraz ızgara */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `
              repeating-linear-gradient(45deg, rgba(201,168,76,0.04) 0px, rgba(201,168,76,0.04) 1px, transparent 1px, transparent 48px),
              repeating-linear-gradient(-45deg, rgba(201,168,76,0.04) 0px, rgba(201,168,76,0.04) 1px, transparent 1px, transparent 48px)
            `,
            pointerEvents: 'none',
          }} />

          {/* Altın çerçeve */}
          <div style={{
            position: 'absolute', inset: '48px',
            border: '1px solid rgba(201,168,76,0.18)', pointerEvents: 'none',
          }}>
            <div style={{ position: 'absolute', top: -1, left: -1, width: 36, height: 36, borderTop: '1.5px solid #C9A84C', borderLeft: '1.5px solid #C9A84C' }} />
            <div style={{ position: 'absolute', top: -1, right: -1, width: 36, height: 36, borderTop: '1.5px solid #C9A84C', borderRight: '1.5px solid #C9A84C' }} />
            <div style={{ position: 'absolute', bottom: -1, left: -1, width: 36, height: 36, borderBottom: '1.5px solid #C9A84C', borderLeft: '1.5px solid #C9A84C' }} />
            <div style={{ position: 'absolute', bottom: -1, right: -1, width: 36, height: 36, borderBottom: '1.5px solid #C9A84C', borderRight: '1.5px solid #C9A84C' }} />
          </div>

          {/* Merkez süsleme */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'heroFadeIn 1s ease 0.6s both',
          }}>
            <div style={{ animation: 'ornamentSpin 80s linear infinite' }}>
              <HeroOrnament />
            </div>
          </div>

          {/* Alt metin */}
          <div style={{ position: 'absolute', bottom: '56px', left: 0, right: 0, textAlign: 'center' }}>
            <span style={{
              fontSize: '10px', letterSpacing: '0.38em', textTransform: 'uppercase',
              color: 'rgba(247,240,230,0.3)', fontFamily: "'DM Sans', sans-serif",
            }}>
              Türk El Sanatları Mirası
            </span>
          </div>
        </div>
      </div>

      {/* Filtreler */}
      <div style={{
        background: 'white', padding: '24px 48px',
        borderBottom: '1px solid #f0e8e8',
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', gap: '12px', flexWrap: 'wrap'
      }}>
        <span style={{ fontSize: '14px', fontWeight: '600', color: '#6D0C0C' }}>
          Filtrele:
        </span>

        <input
          type="text"
          placeholder="Renk ara..."
          style={{ ...inputStyle, width: '130px' }}
          value={filtre.renk}
          onChange={e => setFiltre({ ...filtre, renk: e.target.value })}
          onFocus={e => e.target.style.border = '1.5px solid #6D0C0C'}
          onBlur={e => e.target.style.border = '1.5px solid #f0e8e8'}
        />

        <input
          type="text"
          placeholder="Boyut ara... (200x300)"
          style={{ ...inputStyle, width: '170px' }}
          value={filtre.boyut}
          onChange={e => setFiltre({ ...filtre, boyut: e.target.value })}
          onFocus={e => e.target.style.border = '1.5px solid #6D0C0C'}
          onBlur={e => e.target.style.border = '1.5px solid #f0e8e8'}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="number"
            placeholder="Min ₺"
            style={{ ...inputStyle, width: '90px' }}
            value={filtre.minFiyat}
            onChange={e => setFiltre({ ...filtre, minFiyat: e.target.value })}
            onFocus={e => e.target.style.border = '1.5px solid #6D0C0C'}
            onBlur={e => e.target.style.border = '1.5px solid #f0e8e8'}
          />
          <span style={{ color: '#888' }}>—</span>
          <input
            type="number"
            placeholder="Max ₺"
            style={{ ...inputStyle, width: '90px' }}
            value={filtre.maxFiyat}
            onChange={e => setFiltre({ ...filtre, maxFiyat: e.target.value })}
            onFocus={e => e.target.style.border = '1.5px solid #6D0C0C'}
            onBlur={e => e.target.style.border = '1.5px solid #f0e8e8'}
          />
        </div>

        {aktifFiltre && (
          <button onClick={filtreTemizle} style={{
            padding: '10px 16px', background: '#fff1f2',
            color: '#e11d48', border: '1px solid #fecdd3',
            borderRadius: '10px', cursor: 'pointer',
            fontSize: '13px', fontWeight: '500'
          }}>
            Temizle ✕
          </button>
        )}
      </div>

      {/* Ürünler */}
      <div id="koleksiyon" style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px', scrollMarginTop: '72px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#1a1a1a', margin: 0 }}>Tüm Halılar</h2>
          <span style={{ color: '#888', fontSize: '14px' }}>{filtrelenmis.length} ürün bulundu</span>
        </div>

        {filtrelenmis.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <p style={{ color: '#888', fontSize: '16px' }}>Filtreyle eşleşen ürün bulunamadı</p>
            <button onClick={filtreTemizle} style={{
              marginTop: '16px', padding: '10px 24px',
              background: '#6D0C0C', color: 'white',
              border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: '600'
            }}>
              Filtreyi Temizle
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '28px'
          }}>
            {filtrelenmis.map((hali) => (
              <div key={hali.id} style={{
                background: 'white', borderRadius: '20px', overflow: 'hidden',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #f0e8e8',
                transition: 'all 0.25s ease', cursor: 'pointer',
                }}
                onClick={() => navigate(`/hali/${hali.id}`)}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(109,12,12,0.12)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)';
                }}
              >
                <div style={{
                  height: '220px',
                  backgroundImage: `url(${getHaliResim(hali)})`,
                  backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute', top: '12px', right: '12px',
                    background: hali.stok > 0 ? '#f0fdf4' : '#fff1f2',
                    color: hali.stok > 0 ? '#16a34a' : '#e11d48',
                    padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600'
                  }}>
                    {hali.stok > 0 ? `${hali.stok} adet` : 'Tükendi'}
                  </div>
                </div>

                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: '600', color: '#1a1a1a', margin: '0 0 12px' }}>
                    {hali.ad}
                  </h3>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
                    {[hali.boyut, hali.renk, hali.desen].map((tag, i) => (
                      <span key={i} style={{
                        background: '#fdf6f6', color: '#6D0C0C',
                        padding: '4px 12px', borderRadius: '20px',
                        fontSize: '13px', border: '1px solid #f0e8e8'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '24px', fontWeight: '800', color: '#6D0C0C' }}>
                      {Number(hali.fiyat).toLocaleString('tr-TR')} ₺
                    </span>
                    <button style={{
                      background: '#6D0C0C', color: 'white', border: 'none',
                      padding: '10px 22px', borderRadius: '10px', cursor: 'pointer',
                      fontWeight: '600', fontSize: '14px', transition: 'background 0.2s'
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = '#8B1010'}
                      onMouseLeave={e => e.currentTarget.style.background = '#6D0C0C'}
                    >
                      Satın Al
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnaSayfa;