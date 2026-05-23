package com.halisatis.hali_satis_backend.dto;

import lombok.Data;

@Data
public class GirisRequest {
    private String email;
    private String sifre;
}