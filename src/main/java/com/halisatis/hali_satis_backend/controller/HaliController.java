package com.halisatis.hali_satis_backend.controller;

import com.halisatis.hali_satis_backend.model.Hali;
import com.halisatis.hali_satis_backend.service.HaliService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/halilar")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class HaliController {

    private final HaliService haliService;

    @GetMapping
    public List<Hali> hepsiniGetir() {
        return haliService.hepsiniGetir();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Hali> idIleGetir(@PathVariable Long id) {
        return ResponseEntity.ok(haliService.idIleGetir(id));
    }

    @PostMapping
    public ResponseEntity<Hali> kaydet(@RequestBody Hali hali) {
        return ResponseEntity.ok(haliService.kaydet(hali));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Hali> guncelle(@PathVariable Long id, @RequestBody Hali hali) {
        return ResponseEntity.ok(haliService.guncelle(id, hali));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> sil(@PathVariable Long id) {
        haliService.sil(id);
        return ResponseEntity.noContent().build();
    }
}