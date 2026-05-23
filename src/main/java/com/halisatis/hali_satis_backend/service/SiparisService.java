package com.halisatis.hali_satis_backend.service;

import com.halisatis.hali_satis_backend.model.Hali;
import com.halisatis.hali_satis_backend.model.Kullanici;
import com.halisatis.hali_satis_backend.model.Siparis;
import com.halisatis.hali_satis_backend.repository.HaliRepository;
import com.halisatis.hali_satis_backend.repository.KullaniciRepository;
import com.halisatis.hali_satis_backend.repository.SiparisRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SiparisService {

    private final SiparisRepository siparisRepository;
    private final HaliRepository haliRepository;
    private final KullaniciRepository kullaniciRepository;

    public Siparis siparisOlustur(Long kullaniciId, Long haliId, Integer adet) {
        Kullanici kullanici = kullaniciRepository.findById(kullaniciId)
                .orElseThrow(() -> new RuntimeException("Kullanici bulunamadi!"));

        Hali hali = haliRepository.findById(haliId)
                .orElseThrow(() -> new RuntimeException("Hali bulunamadi!"));

        if (hali.getStok() < adet) {
            throw new RuntimeException("Yeterli stok yok!");
        }

        hali.setStok(hali.getStok() - adet);
        haliRepository.save(hali);

        Siparis siparis = new Siparis();
        siparis.setKullanici(kullanici);
        siparis.setHali(hali);
        siparis.setAdet(adet);
        siparis.setToplamFiyat(hali.getFiyat().multiply(BigDecimal.valueOf(adet)));

        return siparisRepository.save(siparis);
    }

    public List<Siparis> kullanicininSiparisleri(Long kullaniciId) {
        return siparisRepository.findByKullaniciId(kullaniciId);
    }

    public List<Siparis> tumSiparisler() {
        return siparisRepository.findAll();
    }

    public Siparis durumGuncelle(Long siparisId, Siparis.SiparisDurumu durum) {
        Siparis siparis = siparisRepository.findById(siparisId)
                .orElseThrow(() -> new RuntimeException("Siparis bulunamadi!"));
        siparis.setDurum(durum);
        return siparisRepository.save(siparis);
    }
}