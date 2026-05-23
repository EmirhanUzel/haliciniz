package com.halisatis.hali_satis_backend.repository;

import com.halisatis.hali_satis_backend.model.Hali;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HaliRepository extends JpaRepository<Hali, Long> {

    List<Hali> findByRenk(String renk);

    List<Hali> findByDesen(String desen);

    List<Hali> findByBoyut(String boyut);
}