import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSepet } from '../context/SepetContext';
import { useAuthModal } from '../context/AuthModalContext';
import { useState, useEffect } from 'react';

const LogoMark = ({ scrolled }) => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
    <polygon points="13,2 24,13 13,24 2,13"
      stroke={scrolled ? '#6D0C0C' : '#C9A84C'} strokeWidth="1" fill="none"
      style={{ transition: 'stroke 0.4s ease' }} />
    <polygon points="13,7 19,13 13,19 7,13"
      stroke={scrolled ? '#6D0C0C' : '#C9A84C'} strokeWidth="0.8"
      fill={scrolled ? 'rgba(109,12,12,0.08)' : 'rgba(201,168,76,0.1)'}
      style={{ transition: 'all 0.4s ease' }} />
    <circle cx="13" cy="13" r="2.5" fill={scrolled ? '#6D0C0C' : '#C9A84C'}
      style={{ transition: 'fill 0.4s ease' }} />
  </svg>
);

const CartIcon = ({ color }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const Navbar = () => {
  const { kullanici, cikisYap } = useAuth();
  const { toplamAdet } = useSepet();
  const { ac: modalAc } = useAuthModal();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  const anaSayfaMi = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ana sayfa dışında her zaman solid görün
  const solid = !anaSayfaMi || scrolled;

  const handleCikis = () => {
    cikisYap();
    navigate('/');
  };

  const fg = solid ? '#1a0505' : '#F7F0E6';
  const fgMuted = solid ? 'rgba(26,5,5,0.45)' : 'rgba(247,240,230,0.5)';

  const linkStyle = (id) => ({
    color: hovered === null ? fg : hovered === id ? fg : fgMuted,
    textDecoration: 'none',
    fontSize: '12px',
    fontWeight: '400',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    fontFamily: "'DM Sans', sans-serif",
    position: 'relative',
    paddingBottom: '3px',
    transition: 'color 0.25s ease, opacity 0.25s ease',
    display: 'inline-block',
  });

  const underline = (id) => ({
    position: 'absolute',
    bottom: 0, left: 0,
    width: hovered === id ? '100%' : '0%',
    height: '1px',
    background: '#C9A84C',
    transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
  });

  return (
    <>
      <style>{`
        @keyframes navDrop {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: '72px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 56px',
        background: solid ? 'rgba(255,255,255,0.94)' : 'transparent',
        backdropFilter: solid ? 'blur(16px) saturate(180%)' : 'none',
        borderBottom: solid ? '1px solid rgba(109,12,12,0.1)' : '1px solid rgba(247,240,230,0.08)',
        boxShadow: solid ? '0 4px 32px rgba(0,0,0,0.07)' : 'none',
        transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        animation: 'navDrop 0.6s cubic-bezier(0.4,0,0.2,1) both',
      }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <LogoMark scrolled={solid} />
          <div>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '20px', fontWeight: '600',
              color: fg,
              letterSpacing: '0.03em', lineHeight: 1.1,
              transition: 'color 0.4s ease',
            }}>
              Halı<span style={{ color: '#C9A84C' }}>Satış</span>
            </div>
            <div style={{
              fontSize: '8.5px', letterSpacing: '0.28em', textTransform: 'uppercase',
              color: fgMuted, fontFamily: "'DM Sans', sans-serif", lineHeight: 1,
              transition: 'color 0.4s ease',
            }}>
              El Dokuma
            </div>
          </div>
        </Link>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '36px' }}>
          <Link to="/" style={linkStyle('kol')}
            onMouseEnter={() => setHovered('kol')}
            onMouseLeave={() => setHovered(null)}>
            Koleksiyon
            <span style={underline('kol')} />
          </Link>

          {kullanici && (
            <Link to="/siparislerim" style={linkStyle('sip')}
              onMouseEnter={() => setHovered('sip')}
              onMouseLeave={() => setHovered(null)}>
              Siparişlerim
              <span style={underline('sip')} />
            </Link>
          )}

          {kullanici?.rol === 'ADMIN' && (
            <Link to="/admin" style={linkStyle('admin')}
              onMouseEnter={() => setHovered('admin')}
              onMouseLeave={() => setHovered(null)}>
              Yönetim
              <span style={underline('admin')} />
            </Link>
          )}

          <div style={{ width: '1px', height: '18px', background: solid ? 'rgba(109,12,12,0.12)' : 'rgba(247,240,230,0.15)', transition: 'background 0.4s ease' }} />

          {/* Sepet ikonu */}
          <button onClick={() => navigate('/sepet')} style={{
            position: 'relative', background: 'none', border: 'none',
            cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center',
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            <CartIcon color={solid ? '#1a0505' : '#F7F0E6'} />
            {toplamAdet > 0 && (
              <span style={{
                position: 'absolute', top: '-4px', right: '-6px',
                background: '#C9A84C', color: '#0D0503',
                fontSize: '10px', fontWeight: '700',
                fontFamily: "'DM Sans', sans-serif",
                width: '17px', height: '17px',
                borderRadius: '50%', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                lineHeight: 1,
              }}>
                {toplamAdet > 9 ? '9+' : toplamAdet}
              </span>
            )}
          </button>

          {kullanici ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ fontSize: '12px', color: fgMuted, fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.02em', transition: 'color 0.4s ease' }}>
                {kullanici.email}
              </span>
              <button onClick={handleCikis} style={{
                padding: '8px 20px',
                background: 'transparent',
                color: solid ? '#6D0C0C' : '#F7F0E6',
                border: `1px solid ${solid ? 'rgba(109,12,12,0.4)' : 'rgba(247,240,230,0.35)'}`,
                borderRadius: '2px', cursor: 'pointer',
                fontSize: '11px', fontWeight: '500',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#6D0C0C';
                e.currentTarget.style.color = '#F7F0E6';
                e.currentTarget.style.borderColor = '#6D0C0C';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = solid ? '#6D0C0C' : '#F7F0E6';
                e.currentTarget.style.borderColor = solid ? 'rgba(109,12,12,0.4)' : 'rgba(247,240,230,0.35)';
              }}>
                Çıkış
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              <button onClick={() => modalAc('giris')}
                style={{ ...linkStyle('giris'), background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                onMouseEnter={() => setHovered('giris')}
                onMouseLeave={() => setHovered(null)}>
                Giriş Yap
                <span style={underline('giris')} />
              </button>
              <button onClick={() => modalAc('kayit')} style={{
                padding: '9px 24px',
                background: '#C9A84C', color: '#0D0503',
                border: 'none', borderRadius: '2px', cursor: 'pointer',
                fontSize: '11px', fontWeight: '600',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                fontFamily: "'DM Sans', sans-serif",
                transition: 'background 0.25s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#E0BA55'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#C9A84C'; }}>
                Kayıt Ol
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
