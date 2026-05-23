import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { haliAPI, uploadAPI, siparisAPI } from '../services/api';
import { getHaliResim } from '../utils/resim';

const BOŞ_FORM = { ad: '', fiyat: '', boyut: '', renk: '', desen: '', aciklama: '', stok: '', resimUrl: '' };

const inputCls = {
  width: '100%', padding: '10px 13px',
  border: '1.5px solid #f0e8e8', borderRadius: '6px',
  fontSize: '13.5px', outline: 'none', boxSizing: 'border-box',
  fontFamily: "'DM Sans', sans-serif", color: '#1a1a1a',
  background: '#fdfafa', transition: 'border-color 0.2s',
};

const labelCls = {
  display: 'block', fontSize: '11px', fontWeight: '600',
  color: '#666', marginBottom: '5px',
  letterSpacing: '0.08em', textTransform: 'uppercase',
  fontFamily: "'DM Sans', sans-serif",
};

const DURUM_ETIKET = {
  BEKLEMEDE: { label: 'Beklemede', renk: '#d97706', bg: '#fffbeb' },
  ONAYLANDI: { label: 'Onaylandı', renk: '#2563eb', bg: '#eff6ff' },
  KARGODA: { label: 'Kargoda', renk: '#7c3aed', bg: '#f5f3ff' },
  TESLIM_EDILDI: { label: 'Teslim Edildi', renk: '#16a34a', bg: '#f0fdf4' },
  IPTAL: { label: 'İptal', renk: '#e11d48', bg: '#fff1f2' },
};

const Admin = () => {
  const { kullanici } = useAuth();
  const navigate = useNavigate();
  const [sekme, setSekme] = useState('urunler'); // 'urunler' | 'siparisler'
  const [halilar, setHalilar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [modalAcik, setModalAcik] = useState(false);
  const [duzenleId, setDuzenleId] = useState(null);
  const [form, setForm] = useState(BOŞ_FORM);
  const [resimMod, setResimMod] = useState('url'); // 'url' | 'yukle'
  const [yuklemeYukleniyor, setYuklemeYukleniyor] = useState(false);
  const [onizleme, setOnizleme] = useState('');
  const [kaydetYukleniyor, setKaydetYukleniyor] = useState(false);
  const [hata, setHata] = useState('');
  const [silOnay, setSilOnay] = useState(null);
  const dosyaRef = useRef();

  const [siparisler, setSiparisler] = useState([]);
  const [siparisYukleniyor, setSiparisYukleniyor] = useState(false);

  useEffect(() => {
    if (!kullanici || kullanici.rol !== 'ADMIN') {
      navigate('/');
    }
  }, [kullanici]);

  useEffect(() => {
    haliGetir();
  }, []);

  useEffect(() => {
    if (sekme === 'siparisler') siparisGetir();
  }, [sekme]);

  const siparisGetir = () => {
    setSiparisYukleniyor(true);
    siparisAPI.tumSiparisler()
      .then(r => setSiparisler(r.data))
      .catch(() => {})
      .finally(() => setSiparisYukleniyor(false));
  };

  const handleDurumGuncelle = async (siparisId, yeniDurum) => {
    try {
      await siparisAPI.durumGuncelle(siparisId, yeniDurum);
      setSiparisler(prev => prev.map(s => s.id === siparisId ? { ...s, durum: yeniDurum } : s));
    } catch {
      alert('Durum güncellenirken hata oluştu.');
    }
  };

  const haliGetir = () => {
    setYukleniyor(true);
    haliAPI.hepsiniGetir()
      .then(r => setHalilar(r.data))
      .finally(() => setYukleniyor(false));
  };

  const modalAc = (hali = null) => {
    setHata('');
    if (hali) {
      setDuzenleId(hali.id);
      setForm({
        ad: hali.ad || '', fiyat: hali.fiyat || '',
        boyut: hali.boyut || '', renk: hali.renk || '',
        desen: hali.desen || '', aciklama: hali.aciklama || '',
        stok: hali.stok || '', resimUrl: hali.resimUrl || '',
      });
      setOnizleme(hali.resimUrl ? getHaliResim(hali) : '');
    } else {
      setDuzenleId(null);
      setForm(BOŞ_FORM);
      setOnizleme('');
    }
    setResimMod('url');
    setModalAcik(true);
  };

  const modalKapat = () => { setModalAcik(false); setHata(''); };

  const handleDosyaSec = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setYuklemeYukleniyor(true);
    setHata('');
    try {
      const res = await uploadAPI.resimYukle(file);
      const url = res.data.url || res.data;
      setForm(f => ({ ...f, resimUrl: url }));
      setOnizleme(url.startsWith('/uploads/') ? `http://localhost:8080${url}` : url);
    } catch (err) {
      const mesaj = err?.response?.data?.hata || err?.response?.data || err?.message || 'Bilinmeyen hata';
      setHata(`Dosya yüklenemedi: ${mesaj} (${err?.response?.status || 'bağlantı yok'})`);
    } finally {
      setYuklemeYukleniyor(false);
    }
  };

  const handleKaydet = async (e) => {
    e.preventDefault();
    setKaydetYukleniyor(true); setHata('');
    try {
      const veri = {
        ...form,
        fiyat: parseFloat(form.fiyat),
        stok: parseInt(form.stok),
      };
      if (duzenleId) {
        await haliAPI.guncelle(duzenleId, veri);
      } else {
        await haliAPI.ekle(veri);
      }
      modalKapat();
      haliGetir();
    } catch {
      setHata('Kaydedilirken hata oluştu.');
    } finally {
      setKaydetYukleniyor(false);
    }
  };

  const handleSil = async (id) => {
    try {
      await haliAPI.sil(id);
      setSilOnay(null);
      haliGetir();
    } catch {
      alert('Silinirken hata oluştu.');
    }
  };

  if (!kullanici || kullanici.rol !== 'ADMIN') return null;

  return (
    <div style={{ minHeight: '100vh', background: '#fdf6f6', paddingTop: '72px' }}>
      <style>{`
        .admin-row:hover { background: #fdf6f6 !important; }
        .admin-edit:hover { color: #6D0C0C !important; }
        .admin-del:hover { color: #e11d48 !important; }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>

        {/* Başlık */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '28px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <div style={{ width: '20px', height: '1px', background: '#C9A84C' }} />
              <span style={{ fontSize: '10px', letterSpacing: '0.25em', color: '#C9A84C', textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif" }}>
                Yönetim Paneli
              </span>
            </div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '32px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
              {sekme === 'urunler' ? 'Ürün Yönetimi' : 'Sipariş Yönetimi'}
            </h1>
          </div>
          {sekme === 'urunler' && (
            <button onClick={() => modalAc()} style={{
              padding: '11px 28px', background: '#6D0C0C', color: 'white',
              border: 'none', borderRadius: '2px', cursor: 'pointer',
              fontSize: '12px', fontWeight: '600', letterSpacing: '0.12em',
              textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#8B1010'}
            onMouseLeave={e => e.currentTarget.style.background = '#6D0C0C'}
            >
              + Yeni Ürün Ekle
            </button>
          )}
        </div>

        {/* Sekmeler */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', background: 'white', padding: '6px', borderRadius: '10px', border: '1px solid #f0e8e8', width: 'fit-content' }}>
          {[['urunler', 'Ürünler'], ['siparisler', 'Siparişler']].map(([key, label]) => (
            <button key={key} onClick={() => setSekme(key)} style={{
              padding: '9px 24px', border: 'none', borderRadius: '7px', cursor: 'pointer',
              fontSize: '13px', fontWeight: '600', fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.2s',
              background: sekme === key ? '#6D0C0C' : 'transparent',
              color: sekme === key ? 'white' : '#888',
            }}>{label}</button>
          ))}
        </div>

        {/* Ürünler Tablosu */}
        {sekme === 'urunler' && <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #f0e8e8', overflow: 'hidden' }}>
          {yukleniyor ? (
            <div style={{ padding: '60px', textAlign: 'center', color: '#aaa', fontFamily: "'DM Sans', sans-serif" }}>
              Yükleniyor...
            </div>
          ) : halilar.length === 0 ? (
            <div style={{ padding: '60px', textAlign: 'center', color: '#aaa', fontFamily: "'DM Sans', sans-serif" }}>
              Henüz ürün yok
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #f0e8e8', background: '#fdf9f7' }}>
                  {['Görsel', 'Ürün Adı', 'Fiyat', 'Boyut', 'Renk', 'Stok', 'İşlemler'].map(h => (
                    <th key={h} style={{
                      padding: '14px 20px', textAlign: 'left',
                      fontSize: '10.5px', fontWeight: '600',
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: '#888', fontFamily: "'DM Sans', sans-serif",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {halilar.map(hali => (
                  <tr key={hali.id} className="admin-row" style={{ borderBottom: '1px solid #f9f0f0', background: 'white', transition: 'background 0.15s' }}>
                    <td style={{ padding: '12px 20px' }}>
                      <div style={{
                        width: '56px', height: '48px', borderRadius: '8px',
                        backgroundImage: `url(${getHaliResim(hali)})`,
                        backgroundSize: 'cover', backgroundPosition: 'center',
                        border: '1px solid #f0e8e8',
                        background: hali.resimUrl ? undefined : 'linear-gradient(135deg, #fdf6f6, #f5e8e8)',
                      }} />
                    </td>
                    <td style={{ padding: '12px 20px' }}>
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', fontWeight: '600', color: '#1a1a1a' }}>{hali.ad}</div>
                      <div style={{ fontSize: '12px', color: '#bbb', fontFamily: "'DM Sans', sans-serif" }}>{hali.desen}</div>
                    </td>
                    <td style={{ padding: '12px 20px', fontFamily: "'Cormorant Garamond', serif", fontSize: '17px', fontWeight: '600', color: '#6D0C0C' }}>
                      {Number(hali.fiyat).toLocaleString('tr-TR')} ₺
                    </td>
                    <td style={{ padding: '12px 20px', fontSize: '13px', color: '#555', fontFamily: "'DM Sans', sans-serif" }}>{hali.boyut}</td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{ background: '#fdf6f6', color: '#6D0C0C', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', border: '1px solid #f0e8e8', fontFamily: "'DM Sans', sans-serif" }}>
                        {hali.renk}
                      </span>
                    </td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{
                        fontSize: '13px', fontFamily: "'DM Sans', sans-serif", fontWeight: '500',
                        color: hali.stok > 5 ? '#16a34a' : hali.stok > 0 ? '#d97706' : '#e11d48',
                      }}>
                        {hali.stok > 0 ? `${hali.stok} adet` : 'Tükendi'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 20px' }}>
                      <div style={{ display: 'flex', gap: '16px' }}>
                        <button className="admin-edit" onClick={() => modalAc(hali)} style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontSize: '12px', color: '#aaa', fontFamily: "'DM Sans', sans-serif",
                          fontWeight: '500', letterSpacing: '0.04em', transition: 'color 0.2s',
                        }}>
                          Düzenle
                        </button>
                        <button className="admin-del" onClick={() => setSilOnay(hali.id)} style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          fontSize: '12px', color: '#ccc', fontFamily: "'DM Sans', sans-serif",
                          fontWeight: '500', letterSpacing: '0.04em', transition: 'color 0.2s',
                        }}>
                          Sil
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>}

        {/* Siparişler Tablosu */}
        {sekme === 'siparisler' && <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #f0e8e8', overflow: 'hidden' }}>
          {siparisYukleniyor ? (
            <div style={{ padding: '60px', textAlign: 'center', color: '#aaa', fontFamily: "'DM Sans', sans-serif" }}>
              Yükleniyor...
            </div>
          ) : siparisler.length === 0 ? (
            <div style={{ padding: '60px', textAlign: 'center', color: '#aaa', fontFamily: "'DM Sans', sans-serif" }}>
              Henüz sipariş yok
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #f0e8e8', background: '#fdf9f7' }}>
                  {['#', 'Müşteri', 'Ürün', 'Adet', 'Toplam', 'Tarih', 'Durum'].map(h => (
                    <th key={h} style={{
                      padding: '14px 20px', textAlign: 'left',
                      fontSize: '10.5px', fontWeight: '600',
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: '#888', fontFamily: "'DM Sans', sans-serif",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {siparisler.map(siparis => {
                  const durum = DURUM_ETIKET[siparis.durum] || { label: siparis.durum, renk: '#888', bg: '#f5f5f5' };
                  const tarih = siparis.siparisZamani
                    ? new Date(siparis.siparisZamani).toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
                    : '-';
                  return (
                    <tr key={siparis.id} className="admin-row" style={{ borderBottom: '1px solid #f9f0f0', background: 'white', transition: 'background 0.15s' }}>
                      <td style={{ padding: '14px 20px', fontSize: '13px', color: '#bbb', fontFamily: "'DM Sans', sans-serif" }}>
                        #{siparis.id}
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: '600', color: '#1a1a1a' }}>
                          {siparis.kullanici?.ad} {siparis.kullanici?.soyad}
                        </div>
                        <div style={{ fontSize: '12px', color: '#bbb' }}>{siparis.kullanici?.email}</div>
                      </td>
                      <td style={{ padding: '14px 20px', fontFamily: "'Cormorant Garamond', serif", fontSize: '16px', fontWeight: '600', color: '#1a1a1a' }}>
                        {siparis.hali?.ad}
                      </td>
                      <td style={{ padding: '14px 20px', fontSize: '14px', color: '#555', fontFamily: "'DM Sans', sans-serif" }}>
                        {siparis.adet} adet
                      </td>
                      <td style={{ padding: '14px 20px', fontFamily: "'Cormorant Garamond', serif", fontSize: '17px', fontWeight: '600', color: '#6D0C0C' }}>
                        {Number(siparis.toplamFiyat).toLocaleString('tr-TR')} ₺
                      </td>
                      <td style={{ padding: '14px 20px', fontSize: '12px', color: '#888', fontFamily: "'DM Sans', sans-serif" }}>
                        {tarih}
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <select
                          value={siparis.durum}
                          onChange={e => handleDurumGuncelle(siparis.id, e.target.value)}
                          style={{
                            padding: '5px 10px', borderRadius: '20px',
                            border: `1.5px solid ${durum.renk}`,
                            background: durum.bg, color: durum.renk,
                            fontSize: '12px', fontWeight: '600',
                            fontFamily: "'DM Sans', sans-serif",
                            cursor: 'pointer', outline: 'none',
                          }}
                        >
                          {Object.entries(DURUM_ETIKET).map(([val, { label }]) => (
                            <option key={val} value={val}>{label}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>}

      </div>

      {/* Ekleme / Düzenleme Modalı */}
      {modalAcik && (
        <>
          <div onClick={modalKapat} style={{
            position: 'fixed', inset: 0, zIndex: 500,
            background: 'rgba(13,5,3,0.55)', backdropFilter: 'blur(4px)',
          }} />
          <div style={{
            position: 'fixed', inset: 0, zIndex: 501,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '20px', overflowY: 'auto',
          }}>
            <div style={{
              background: 'white', borderRadius: '16px', width: '100%', maxWidth: '560px',
              boxShadow: '0 24px 64px rgba(13,5,3,0.18)',
              animation: 'modalIn 0.28s cubic-bezier(0.4,0,0.2,1) both',
              overflow: 'hidden',
            }}>
              <style>{`@keyframes modalIn { from { opacity:0; transform:translateY(-14px) scale(0.97); } to { opacity:1; transform:none; } }`}</style>

              <div style={{ height: '4px', background: 'linear-gradient(90deg, #6D0C0C, #C9A84C, #6D0C0C)' }} />

              <div style={{ padding: '28px 32px 32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
                    {duzenleId ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
                  </h2>
                  <button onClick={modalKapat} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#bbb', fontSize: '18px' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#6D0C0C'}
                    onMouseLeave={e => e.currentTarget.style.color = '#bbb'}
                  >✕</button>
                </div>

                {hata && (
                  <div style={{ background: '#fff1f2', border: '1px solid #fecdd3', borderRadius: '8px', padding: '10px 14px', color: '#e11d48', marginBottom: '16px', fontSize: '13px', fontFamily: "'DM Sans', sans-serif" }}>
                    {hata}
                  </div>
                )}

                <form onSubmit={handleKaydet}>
                  {/* Ad */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={labelCls}>Ürün Adı</label>
                    <input style={inputCls} value={form.ad} placeholder="Anadolu Desenli Halı"
                      onChange={e => setForm(f => ({ ...f, ad: e.target.value }))}
                      onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                      onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                      required />
                  </div>

                  {/* Fiyat + Stok */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                    <div>
                      <label style={labelCls}>Fiyat (₺)</label>
                      <input style={inputCls} type="number" value={form.fiyat} placeholder="2500"
                        onChange={e => setForm(f => ({ ...f, fiyat: e.target.value }))}
                        onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                        onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                        required />
                    </div>
                    <div>
                      <label style={labelCls}>Stok (adet)</label>
                      <input style={inputCls} type="number" value={form.stok} placeholder="10"
                        onChange={e => setForm(f => ({ ...f, stok: e.target.value }))}
                        onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                        onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                        required />
                    </div>
                  </div>

                  {/* Boyut + Renk */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                    <div>
                      <label style={labelCls}>Boyut</label>
                      <input style={inputCls} value={form.boyut} placeholder="200x300"
                        onChange={e => setForm(f => ({ ...f, boyut: e.target.value }))}
                        onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                        onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                        required />
                    </div>
                    <div>
                      <label style={labelCls}>Renk</label>
                      <input style={inputCls} value={form.renk} placeholder="Kırmızı"
                        onChange={e => setForm(f => ({ ...f, renk: e.target.value }))}
                        onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                        onBlur={e => e.target.style.borderColor = '#f0e8e8'}
                        required />
                    </div>
                  </div>

                  {/* Desen */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={labelCls}>Desen</label>
                    <input style={inputCls} value={form.desen} placeholder="Geometric, Çiçek, Sade..."
                      onChange={e => setForm(f => ({ ...f, desen: e.target.value }))}
                      onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                      onBlur={e => e.target.style.borderColor = '#f0e8e8'} />
                  </div>

                  {/* Açıklama */}
                  <div style={{ marginBottom: '16px' }}>
                    <label style={labelCls}>Açıklama</label>
                    <textarea style={{ ...inputCls, resize: 'vertical', minHeight: '70px' }}
                      value={form.aciklama} placeholder="Ürün hakkında kısa açıklama..."
                      onChange={e => setForm(f => ({ ...f, aciklama: e.target.value }))}
                      onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                      onBlur={e => e.target.style.borderColor = '#f0e8e8'} />
                  </div>

                  {/* Resim */}
                  <div style={{ marginBottom: '24px' }}>
                    <label style={labelCls}>Ürün Görseli</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1.5px solid #f0e8e8', borderRadius: '8px', overflow: 'hidden', marginBottom: '10px' }}>
                      {[['url', 'URL Gir'], ['yukle', 'Dosya Yükle']].map(([m, etiket]) => (
                        <button key={m} type="button" onClick={() => setResimMod(m)} style={{
                          padding: '8px', background: resimMod === m ? '#6D0C0C' : 'transparent',
                          color: resimMod === m ? 'white' : '#888',
                          border: 'none', cursor: 'pointer',
                          fontSize: '11.5px', fontWeight: '600',
                          letterSpacing: '0.06em', textTransform: 'uppercase',
                          fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s',
                        }}>{etiket}</button>
                      ))}
                    </div>

                    {resimMod === 'url' ? (
                      <input style={inputCls} value={form.resimUrl} placeholder="https://... veya /uploads/resim.jpg"
                        onChange={e => { setForm(f => ({ ...f, resimUrl: e.target.value })); setOnizleme(e.target.value); }}
                        onFocus={e => e.target.style.borderColor = '#6D0C0C'}
                        onBlur={e => e.target.style.borderColor = '#f0e8e8'} />
                    ) : (
                      <div>
                        <input ref={dosyaRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleDosyaSec} />
                        <button type="button" onClick={() => dosyaRef.current.click()} disabled={yuklemeYukleniyor} style={{
                          width: '100%', padding: '10px',
                          background: '#fdf6f6', color: '#6D0C0C',
                          border: '1.5px dashed #e0c8c8', borderRadius: '6px',
                          cursor: 'pointer', fontSize: '13px',
                          fontFamily: "'DM Sans', sans-serif",
                          transition: 'all 0.2s',
                        }}>
                          {yuklemeYukleniyor ? 'Yükleniyor...' : form.resimUrl ? '✓ Dosya yüklendi — değiştir' : 'Dosya seç (JPG, PNG, WebP)'}
                        </button>
                      </div>
                    )}

                    {/* Önizleme */}
                    {onizleme && (
                      <div style={{ marginTop: '10px', borderRadius: '8px', overflow: 'hidden', height: '120px', border: '1px solid #f0e8e8' }}>
                        <img src={onizleme} alt="önizleme" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={e => { e.target.style.display = 'none'; }} />
                      </div>
                    )}
                  </div>

                  <button type="submit" disabled={kaydetYukleniyor} style={{
                    width: '100%', padding: '13px',
                    background: kaydetYukleniyor ? '#9B4444' : '#6D0C0C',
                    color: 'white', border: 'none', borderRadius: '2px', cursor: 'pointer',
                    fontSize: '12px', fontWeight: '600', letterSpacing: '0.14em',
                    textTransform: 'uppercase', fontFamily: "'DM Sans', sans-serif",
                    transition: 'background 0.25s',
                  }}
                  onMouseEnter={e => !kaydetYukleniyor && (e.currentTarget.style.background = '#8B1010')}
                  onMouseLeave={e => !kaydetYukleniyor && (e.currentTarget.style.background = '#6D0C0C')}
                  >
                    {kaydetYukleniyor ? 'Kaydediliyor...' : duzenleId ? 'Güncelle' : 'Ürün Ekle'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Silme Onay Modalı */}
      {silOnay && (
        <>
          <div onClick={() => setSilOnay(null)} style={{ position: 'fixed', inset: 0, zIndex: 502, background: 'rgba(13,5,3,0.4)', backdropFilter: 'blur(2px)' }} />
          <div style={{ position: 'fixed', inset: 0, zIndex: 503, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
            <div style={{ background: 'white', borderRadius: '14px', padding: '32px', maxWidth: '360px', width: '100%', boxShadow: '0 16px 48px rgba(13,5,3,0.15)', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>⚠️</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', color: '#1a1a1a', margin: '0 0 8px' }}>Emin misiniz?</h3>
              <p style={{ fontSize: '13px', color: '#888', fontFamily: "'DM Sans', sans-serif", margin: '0 0 24px' }}>Bu ürün kalıcı olarak silinecek.</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={() => setSilOnay(null)} style={{
                  flex: 1, padding: '10px', background: '#f5f5f5', color: '#555',
                  border: 'none', borderRadius: '6px', cursor: 'pointer',
                  fontSize: '13px', fontFamily: "'DM Sans', sans-serif",
                }}>İptal</button>
                <button onClick={() => handleSil(silOnay)} style={{
                  flex: 1, padding: '10px', background: '#e11d48', color: 'white',
                  border: 'none', borderRadius: '6px', cursor: 'pointer',
                  fontSize: '13px', fontWeight: '600', fontFamily: "'DM Sans', sans-serif",
                }}>Sil</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Admin;
