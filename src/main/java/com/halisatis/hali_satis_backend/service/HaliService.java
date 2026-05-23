package com.halisatis.hali_satis_backend.service;

import com.halisatis.hali_satis_backend.model.Hali;
import com.halisatis.hali_satis_backend.repository.HaliRepository;
import com.halisatis.hali_satis_backend.repository.SepetUrunRepository;
import com.halisatis.hali_satis_backend.repository.SiparisRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HaliService {

    private final HaliRepository haliRepository;
    private final SepetUrunRepository sepetUrunRepository;
    private final SiparisRepository siparisRepository;

    public List<Hali> hepsiniGetir() {
        return haliRepository.findAll();
    }

    public Hali idIleGetir(Long id) {
        return haliRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Halı bulunamadı: " + id));
    }

    public Hali kaydet(Hali hali) {
        return haliRepository.save(hali);
    }

    public Hali guncelle(Long id, Hali yeniHali) {
        Hali mevcutHali = idIleGetir(id);
        mevcutHali.setAd(yeniHali.getAd());
        mevcutHali.setFiyat(yeniHali.getFiyat());
        mevcutHali.setBoyut(yeniHali.getBoyut());
        mevcutHali.setRenk(yeniHali.getRenk());
        mevcutHali.setDesen(yeniHali.getDesen());
        mevcutHali.setAciklama(yeniHali.getAciklama());
        mevcutHali.setResimUrl(yeniHali.getResimUrl());
        mevcutHali.setStok(yeniHali.getStok());
        return haliRepository.save(mevcutHali);
    }

    @Transactional
    public void sil(Long id) {
        sepetUrunRepository.deleteByHaliId(id);
        siparisRepository.deleteByHaliId(id);
        haliRepository.deleteById(id);
    }
}