package com.halisatis.hali_satis_backend.controller;

import com.halisatis.hali_satis_backend.dto.SepetUrunResponse;
import com.halisatis.hali_satis_backend.model.Siparis;
import com.halisatis.hali_satis_backend.service.SepetService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sepet")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SepetController {

    private final SepetService sepetService;

    @GetMapping("/{kullaniciId}")
    public ResponseEntity<List<SepetUrunResponse>> sepetGetir(@PathVariable Long kullaniciId) {
        return ResponseEntity.ok(sepetService.sepetGetir(kullaniciId));
    }

    @PostMapping("/{kullaniciId}/{haliId}")
    public ResponseEntity<SepetUrunResponse> sepeteEkle(
            @PathVariable Long kullaniciId,
            @PathVariable Long haliId,
            @RequestParam(defaultValue = "1") Integer adet) {
        return ResponseEntity.ok(sepetService.sepeteEkle(kullaniciId, haliId, adet));
    }

    @PutMapping("/{kullaniciId}/{haliId}")
    public ResponseEntity<SepetUrunResponse> adetGuncelle(
            @PathVariable Long kullaniciId,
            @PathVariable Long haliId,
            @RequestParam Integer adet) {
        SepetUrunResponse response = sepetService.adetGuncelle(kullaniciId, haliId, adet);
        if (response == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{kullaniciId}/{haliId}")
    public ResponseEntity<Void> urunKaldir(
            @PathVariable Long kullaniciId,
            @PathVariable Long haliId) {
        sepetService.urunKaldir(kullaniciId, haliId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{kullaniciId}")
    public ResponseEntity<Void> sepetiTemizle(@PathVariable Long kullaniciId) {
        sepetService.sepetiTemizle(kullaniciId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{kullaniciId}/siparis-olustur")
    public ResponseEntity<?> sepettenSiparisOlustur(@PathVariable Long kullaniciId) {
        try {
            List<Siparis> siparisler = sepetService.sepettenSiparisOlustur(kullaniciId);
            return ResponseEntity.ok(Map.of(
                    "mesaj", "Siparişler oluşturuldu",
                    "adet", siparisler.size()
            ));
        } catch (Exception e) {
            String msg = e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName();
            return ResponseEntity.status(500).body(Map.of("message", msg));
        }
    }
}
