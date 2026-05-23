package com.halisatis.hali_satis_backend.controller;

import com.halisatis.hali_satis_backend.model.Siparis;
import com.halisatis.hali_satis_backend.service.SiparisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/siparisler")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SiparisController {

    private final SiparisService siparisService;

    @PostMapping
    public ResponseEntity<Siparis> siparisOlustur(
            @RequestParam Long kullaniciId,
            @RequestParam Long haliId,
            @RequestParam Integer adet) {
        return ResponseEntity.ok(siparisService.siparisOlustur(kullaniciId, haliId, adet));
    }

    @GetMapping("/kullanici/{kullaniciId}")
    public ResponseEntity<List<Siparis>> kullanicininSiparisleri(@PathVariable Long kullaniciId) {
        return ResponseEntity.ok(siparisService.kullanicininSiparisleri(kullaniciId));
    }

    @GetMapping
    public ResponseEntity<List<Siparis>> tumSiparisler() {
        return ResponseEntity.ok(siparisService.tumSiparisler());
    }

    @PutMapping("/{siparisId}/durum")
    public ResponseEntity<Siparis> durumGuncelle(
            @PathVariable Long siparisId,
            @RequestParam Siparis.SiparisDurumu durum) {
        return ResponseEntity.ok(siparisService.durumGuncelle(siparisId, durum));
    }
}