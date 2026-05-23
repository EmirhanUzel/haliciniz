package com.halisatis.hali_satis_backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Entity
@Table(name = "halilar")
public class Hali {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String ad;

    @Column(nullable = false)
    private BigDecimal fiyat;

    @Column(nullable = false)
    private String boyut; // örn: "200x300"

    private String renk;

    private String desen;

    @Column(length = 1000)
    private String aciklama;

    private String resimUrl;

    @Column(nullable = false)
    private Integer stok;
}