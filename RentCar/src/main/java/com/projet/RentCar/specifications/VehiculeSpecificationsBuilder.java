package com.projet.RentCar.specifications;

import org.springframework.data.jpa.domain.Specification;

import com.projet.RentCar.models.Vehicule;

public class VehiculeSpecificationsBuilder {

    private String searchTerm;

    public VehiculeSpecificationsBuilder() {
    }

    public VehiculeSpecificationsBuilder withSearchTerm(String searchTerm) {
        this.searchTerm = searchTerm;
        return this;
    }

    public Specification<Vehicule> build() {
        return new VehiculeSpecification(searchTerm);
    }
}
