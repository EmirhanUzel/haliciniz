package com.halisatis.hali_satis_backend.repository;

import com.halisatis.hali_satis_backend.model.SepetUrun;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

public interface SepetUrunRepository extends JpaRepository<SepetUrun, Long> {

    List<SepetUrun> findByKullaniciId(Long kullaniciId);

    Optional<SepetUrun> findByKullaniciIdAndHaliId(Long kullaniciId, Long haliId);

    @Modifying
    @Transactional
    void deleteByKullaniciIdAndHaliId(Long kullaniciId, Long haliId);

    @Modifying
    @Transactional
    void deleteByKullaniciId(Long kullaniciId);

    @Modifying
    @Transactional
    void deleteByHaliId(Long haliId);
}
