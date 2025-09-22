package com.projet.RentCar.specifications;

import org.springframework.data.jpa.domain.Specification;

import com.projet.RentCar.models.Vehicule;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

public class VehiculeSpecification implements Specification<Vehicule> {

    private final String searchTerm;

    public VehiculeSpecification(String searchTerm) {
        this.searchTerm = searchTerm;
    }

    @SuppressWarnings("null")
    @Override
    public Predicate toPredicate(Root<Vehicule> root, CriteriaQuery<?> query, CriteriaBuilder builder) {
        if (searchTerm == null || searchTerm.isEmpty()) {
            return builder.conjunction();
        }

        return builder.or(
                builder.like(builder.lower(root.get("model")), "%" + searchTerm.toLowerCase() + "%"),
                builder.like(builder.lower(root.get("type")), "%" + searchTerm.toLowerCase() + "%"),
                builder.like(builder.lower(root.get("description")), "%" + searchTerm.toLowerCase() + "%"),
                builder.like(builder.lower(root.get("owner")), "%" + searchTerm.toLowerCase() + "%"),
                builder.like(builder.lower(root.get("location")), "%" + searchTerm.toLowerCase() + "%"));
    }
}
