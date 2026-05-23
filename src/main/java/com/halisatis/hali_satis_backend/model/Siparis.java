package com.halisatis.hali_satis_backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "siparisler")
public class Siparis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "kullanici_id", nullable = false)
    private Kullanici kullanici;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "hali_id", nullable = false)
    private Hali hali;

    @Column(nullable = false)
    private Integer adet;

    @Column(nullable = false)
    private BigDecimal toplamFiyat;

    @Enumerated(EnumType.STRING)
    private SiparisDurumu durum;

    private LocalDateTime siparisZamani;

    @PrePersist
    public void prePersist() {
        siparisZamani = LocalDateTime.now();
        if (durum == null) durum = SiparisDurumu.BEKLEMEDE;
    }

    public enum SiparisDurumu {
        BEKLEMEDE, ONAYLANDI, KARGODA, TESLIM_EDILDI, IPTAL
    }
}