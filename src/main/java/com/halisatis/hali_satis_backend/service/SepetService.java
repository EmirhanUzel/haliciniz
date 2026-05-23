package com.halisatis.hali_satis_backend.service;

import com.halisatis.hali_satis_backend.dto.HaliDTO;
import com.halisatis.hali_satis_backend.dto.SepetUrunResponse;
import com.halisatis.hali_satis_backend.model.Hali;
import com.halisatis.hali_satis_backend.model.Kullanici;
import com.halisatis.hali_satis_backend.model.SepetUrun;
import com.halisatis.hali_satis_backend.model.Siparis;
import com.halisatis.hali_satis_backend.repository.HaliRepository;
import com.halisatis.hali_satis_backend.repository.KullaniciRepository;
import com.halisatis.hali_satis_backend.repository.SepetUrunRepository;
import com.halisatis.hali_satis_backend.repository.SiparisRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SepetService {

    private final SepetUrunRepository sepetUrunRepository;
    private final HaliRepository haliRepository;
    private final KullaniciRepository kullaniciRepository;
    private final SiparisRepository siparisRepository;

    public SepetUrunResponse sepeteEkle(Long kullaniciId, Long haliId, Integer adet) {
        Kullanici kullanici = kullaniciRepository.findById(kullaniciId)
                .orElseThrow(() -> new RuntimeException("Kullanici bulunamadi!"));

        Hali hali = haliRepository.findById(haliId)
                .orElseThrow(() -> new RuntimeException("Hali bulunamadi!"));

        if (hali.getStok() < adet) {
            throw new RuntimeException("Yeterli stok yok!");
        }

        SepetUrun sepetUrun = sepetUrunRepository.findByKullaniciIdAndHaliId(kullaniciId, haliId)
                .map(mevcut -> {
                    int yeniAdet = mevcut.getAdet() + adet;
                    if (yeniAdet > hali.getStok()) {
                        throw new RuntimeException("Yeterli stok yok!");
                    }
                    mevcut.setAdet(yeniAdet);
                    return mevcut;
                })
                .orElseGet(() -> {
                    SepetUrun yeni = new SepetUrun();
                    yeni.setKullanici(kullanici);
                    yeni.setHali(hali);
                    yeni.setAdet(adet);
                    return yeni;
                });

        return toResponse(sepetUrunRepository.save(sepetUrun));
    }

    public List<SepetUrunResponse> sepetGetir(Long kullaniciId) {
        return sepetUrunRepository.findByKullaniciId(kullaniciId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public SepetUrunResponse adetGuncelle(Long kullaniciId, Long haliId, Integer yeniAdet) {
        if (yeniAdet < 1) {
            sepetUrunRepository.deleteByKullaniciIdAndHaliId(kullaniciId, haliId);
            return null;
        }

        SepetUrun sepetUrun = sepetUrunRepository.findByKullaniciIdAndHaliId(kullaniciId, haliId)
                .orElseThrow(() -> new RuntimeException("Sepette bu urun bulunamadi!"));

        if (sepetUrun.getHali().getStok() < yeniAdet) {
            throw new RuntimeException("Yeterli stok yok!");
        }

        sepetUrun.setAdet(yeniAdet);
        return toResponse(sepetUrunRepository.save(sepetUrun));
    }

    public void urunKaldir(Long kullaniciId, Long haliId) {
        sepetUrunRepository.deleteByKullaniciIdAndHaliId(kullaniciId, haliId);
    }

    public void sepetiTemizle(Long kullaniciId) {
        sepetUrunRepository.deleteByKullaniciId(kullaniciId);
    }

    @Transactional
    public List<Siparis> sepettenSiparisOlustur(Long kullaniciId) {
        List<SepetUrun> sepetUrunleri = sepetUrunRepository.findByKullaniciId(kullaniciId);

        if (sepetUrunleri.isEmpty()) {
            throw new RuntimeException("Sepet bos!");
        }

        for (SepetUrun urun : sepetUrunleri) {
            if (urun.getHali().getStok() < urun.getAdet()) {
                throw new RuntimeException(urun.getHali().getAd() + " icin yeterli stok yok!");
            }
        }

        List<Siparis> siparisler = sepetUrunleri.stream().map(urun -> {
            Hali hali = haliRepository.findById(urun.getHali().getId())
                    .orElseThrow(() -> new RuntimeException("Hali bulunamadi!"));

            hali.setStok(hali.getStok() - urun.getAdet());
            haliRepository.save(hali);

            Siparis siparis = new Siparis();
            siparis.setKullanici(urun.getKullanici());
            siparis.setHali(hali);
            siparis.setAdet(urun.getAdet());
            siparis.setToplamFiyat(hali.getFiyat().multiply(BigDecimal.valueOf(urun.getAdet())));
            return siparisRepository.save(siparis);
        }).collect(Collectors.toList());

        sepetUrunRepository.deleteByKullaniciId(kullaniciId);
        return siparisler;
    }

    private SepetUrunResponse toResponse(SepetUrun sepetUrun) {
        Hali hali = sepetUrun.getHali();
        HaliDTO haliDTO = new HaliDTO(
                hali.getId(), hali.getAd(), hali.getFiyat(),
                hali.getBoyut(), hali.getRenk(), hali.getDesen(), hali.getStok(), hali.getResimUrl()
        );
        BigDecimal satirToplam = hali.getFiyat().multiply(BigDecimal.valueOf(sepetUrun.getAdet()));
        return new SepetUrunResponse(sepetUrun.getId(), haliDTO, sepetUrun.getAdet(), satirToplam);
    }
}
