package com.halisatis.hali_satis_backend.service;

import com.halisatis.hali_satis_backend.dto.AuthResponse;
import com.halisatis.hali_satis_backend.dto.GirisRequest;
import com.halisatis.hali_satis_backend.dto.KayitRequest;
import com.halisatis.hali_satis_backend.model.JwtUtil;
import com.halisatis.hali_satis_backend.model.Kullanici;
import com.halisatis.hali_satis_backend.repository.KullaniciRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class KullaniciService {

    private final KullaniciRepository kullaniciRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthResponse kayitOl(KayitRequest request) {
        if (kullaniciRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Bu email zaten kayıtlı!");
        }

        Kullanici kullanici = new Kullanici();
        kullanici.setAd(request.getAd());
        kullanici.setSoyad(request.getSoyad());
        kullanici.setEmail(request.getEmail());
        kullanici.setSifre(passwordEncoder.encode(request.getSifre()));
        kullanici.setRol(Kullanici.Rol.KULLANICI);

        kullanici = kullaniciRepository.save(kullanici);

        String token = jwtUtil.tokenUret(kullanici.getEmail());
        return new AuthResponse(kullanici.getId(), token, kullanici.getEmail(), kullanici.getRol().name());
    }

    public AuthResponse girisYap(GirisRequest request) {
        Kullanici kullanici = kullaniciRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        if (!passwordEncoder.matches(request.getSifre(), kullanici.getSifre())) {
            throw new RuntimeException("Şifre hatalı!");
        }

        String token = jwtUtil.tokenUret(kullanici.getEmail());
        return new AuthResponse(kullanici.getId(), token, kullanici.getEmail(), kullanici.getRol().name());
    }
}