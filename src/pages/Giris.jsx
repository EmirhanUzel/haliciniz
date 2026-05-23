import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Giris = () => {
  const [form, setForm] = useState({ email: '', sifre: '' });
  const [hata, setHata] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);
  const { girisYap } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setYukleniyor(true);
    try {
      const res = await authAPI.girisYap(form);
      girisYap(res.data.token, { email: res.data.email, rol: res.data.rol });
      navigate('/');
    } catch (err) {
      setHata('Email veya şifre hatalı!');
    } finally {
      setYukleniyor(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', background: '#fafafa',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        background: 'white', borderRadius: '24px',
        padding: '48px', width: '100%', maxWidth: '420px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        border: '1px solid #f0f0f0'
      }}>
        <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px', color: '#1a1a1a' }}>
          Hoş geldin 👋
        </h2>
        <p style={{ color: '#888', marginBottom: '32px', fontSize: '15px' }}>
          Hesabına giriş yap
        </p>

        {hata && (
          <div style={{
            background: '#fff1f2', border: '1px solid #fecdd3',
            borderRadius: '10px', padding: '12px 16px',
            color: '#e11d48', marginBottom: '20px', fontSize: '14px'
          }}>
            {hata}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '6px' }}>
              Email
            </label>
            <input type="email" placeholder="ornek@email.com"
              style={{
                width: '100%', padding: '12px 16px',
                border: '1.5px solid #e5e7eb', borderRadius: '10px',
                fontSize: '15px', outline: 'none', boxSizing: 'border-box',
                transition: 'border 0.2s'
              }}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              onFocus={e => e.target.style.border = '1.5px solid #6366f1'}
              onBlur={e => e.target.style.border = '1.5px solid #e5e7eb'}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '6px' }}>
              Şifre
            </label>
            <input type="password" placeholder="••••••••"
              style={{
                width: '100%', padding: '12px 16px',
                border: '1.5px solid #e5e7eb', borderRadius: '10px',
                fontSize: '15px', outline: 'none', boxSizing: 'border-box',
                transition: 'border 0.2s'
              }}
              value={form.sifre}
              onChange={(e) => setForm({ ...form, sifre: e.target.value })}
              onFocus={e => e.target.style.border = '1.5px solid #6366f1'}
              onBlur={e => e.target.style.border = '1.5px solid #e5e7eb'}
            />
          </div>

          <button type="submit" disabled={yukleniyor} style={{
            width: '100%', padding: '13px',
            background: '#6366f1', color: 'white',
            border: 'none', borderRadius: '10px',
            fontSize: '15px', fontWeight: '600', cursor: 'pointer',
            opacity: yukleniyor ? 0.7 : 1
          }}>
            {yukleniyor ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '24px', color: '#888', fontSize: '14px' }}>
          Hesabın yok mu?{' '}
          <Link to="/kayit" style={{ color: '#6366f1', fontWeight: '600', textDecoration: 'none' }}>
            Kayıt Ol
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Giris;