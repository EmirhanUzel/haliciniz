package com.halisatis.hali_satis_backend.controller;

import com.halisatis.hali_satis_backend.dto.AuthResponse;
import com.halisatis.hali_satis_backend.dto.GirisRequest;
import com.halisatis.hali_satis_backend.dto.KayitRequest;
import com.halisatis.hali_satis_backend.service.KullaniciService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final KullaniciService kullaniciService;

    @PostMapping("/kayit")
    public ResponseEntity<AuthResponse> kayitOl(@RequestBody KayitRequest request) {
        return ResponseEntity.ok(kullaniciService.kayitOl(request));
    }

    @PostMapping("/giris")
    public ResponseEntity<AuthResponse> girisYap(@RequestBody GirisRequest request) {
        return ResponseEntity.ok(kullaniciService.girisYap(request));
    }
}