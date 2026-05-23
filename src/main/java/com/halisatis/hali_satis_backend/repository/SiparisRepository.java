package com.halisatis.hali_satis_backend.repository;

import com.halisatis.hali_satis_backend.model.Siparis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Repository
public interface SiparisRepository extends JpaRepository<Siparis, Long> {
    List<Siparis> findByKullaniciId(Long kullaniciId);

    @Modifying
    @Transactional
    void deleteByHaliId(Long haliId);
}