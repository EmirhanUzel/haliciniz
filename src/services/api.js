import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const haliAPI = {
  hepsiniGetir: () => api.get('/halilar'),
  idIleGetir: (id) => api.get(`/halilar/${id}`),
  ekle: (hali) => api.post('/halilar', hali),
  guncelle: (id, hali) => api.put(`/halilar/${id}`, hali),
  sil: (id) => api.delete(`/halilar/${id}`),
};

export const authAPI = {
  kayitOl: (data) => api.post('/auth/kayit', data),
  girisYap: (data) => api.post('/auth/giris', data),
};

export const siparisAPI = {
  siparisOlustur: (kullaniciId, haliId, adet) =>
    api.post(`/siparisler?kullaniciId=${kullaniciId}&haliId=${haliId}&adet=${adet}`),
  siparislerim: (kullaniciId) => api.get(`/siparisler/kullanici/${kullaniciId}`),
  tumSiparisler: () => api.get('/siparisler'),
  durumGuncelle: (siparisId, durum) =>
    api.put(`/siparisler/${siparisId}/durum?durum=${durum}`),
};

export const sepetAPI = {
  getir: (kullaniciId) => api.get(`/sepet/${kullaniciId}`),
  ekle: (kullaniciId, haliId, adet) =>
    api.post(`/sepet/${kullaniciId}/${haliId}?adet=${adet}`),
  adetGuncelle: (kullaniciId, haliId, adet) =>
    api.put(`/sepet/${kullaniciId}/${haliId}?adet=${adet}`),
  kaldir: (kullaniciId, haliId) =>
    api.delete(`/sepet/${kullaniciId}/${haliId}`),
  temizle: (kullaniciId) =>
    api.delete(`/sepet/${kullaniciId}`),
  siparisOlustur: (kullaniciId) =>
    api.post(`/sepet/${kullaniciId}/siparis-olustur`),
};

export const uploadAPI = {
  resimYukle: (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(',')[1];
      api.post('/upload', { dosyaAdi: file.name, data: base64 })
        .then(resolve).catch(reject);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  }),
};

export default api;