package com.projet.RentCar.specifications;

import java.time.LocalDate;

import org.springframework.data.jpa.domain.Specification;

import com.projet.RentCar.models.Booking;

public class BookingSpecificationsBuilder {
    
    Long vehiculeId;
    LocalDate startingDate;
    LocalDate endingDate;

    public BookingSpecificationsBuilder() {

    }

    public BookingSpecificationsBuilder with(Long vehiculeId, LocalDate startingDate, LocalDate endingDate) {
        this.vehiculeId = vehiculeId;
        this.startingDate = startingDate;
        this.endingDate = endingDate;
        return this;
    }

    public Specification<Booking> build() {
        return new BookingSpecification(vehiculeId, startingDate, endingDate); 
    }
}
