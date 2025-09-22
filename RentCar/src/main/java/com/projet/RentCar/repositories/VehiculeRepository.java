package com.projet.RentCar.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import com.projet.RentCar.models.Vehicule;

@Repository

public interface VehiculeRepository extends JpaRepository<Vehicule, Long>, JpaSpecificationExecutor<Vehicule> {

    Optional<List<Vehicule>> findByLocation(String location);
    Page<Vehicule> findAllByUserId(Long userId, Pageable pageable);
}

