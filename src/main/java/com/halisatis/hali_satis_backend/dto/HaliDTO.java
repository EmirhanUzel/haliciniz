package com.halisatis.hali_satis_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HaliDTO {
    private Long id;
    private String ad;
    private BigDecimal fiyat;
    private String boyut;
    private String renk;
    private String desen;
    private Integer stok;
    private String resimUrl;
}
