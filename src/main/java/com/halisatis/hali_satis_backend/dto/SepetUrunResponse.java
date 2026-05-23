package com.halisatis.hali_satis_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SepetUrunResponse {
    private Long id;
    private HaliDTO hali;
    private Integer adet;
    private BigDecimal satirToplam;
}
