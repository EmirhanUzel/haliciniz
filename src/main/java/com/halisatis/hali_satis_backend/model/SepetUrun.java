package com.halisatis.hali_satis_backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "sepet_urunler", uniqueConstraints = @UniqueConstraint(columnNames = {"kullanici_id", "hali_id"}))
public class SepetUrun {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "kullanici_id", nullable = false)
    private Kullanici kullanici;

    @ManyToOne
    @JoinColumn(name = "hali_id", nullable = false)
    private Hali hali;

    @Column(nullable = false)
    private Integer adet;
}