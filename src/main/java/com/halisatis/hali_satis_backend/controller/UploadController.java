package com.halisatis.hali_satis_backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.nio.file.*;
import java.util.Base64;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/upload")
@CrossOrigin(origins = "*")
public class UploadController {

    private static final String UPLOAD_DIR = "uploads/";

    @PostMapping
    public ResponseEntity<?> uploadFile(@RequestBody Map<String, String> body) {
        try {
            String dosyaAdi = body.get("dosyaAdi");
            String base64Data = body.get("data");

            byte[] dosyaBytes = Base64.getDecoder().decode(base64Data);

            Path uploadPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String uzanti = dosyaAdi.contains(".")
                    ? dosyaAdi.substring(dosyaAdi.lastIndexOf("."))
                    : ".jpg";
            String yeniAd = UUID.randomUUID() + uzanti;
            Files.write(uploadPath.resolve(yeniAd), dosyaBytes);

            return ResponseEntity.ok(Map.of("url", "/uploads/" + yeniAd));
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("hata", "Dosya kaydedilemedi"));
        }
    }
}
