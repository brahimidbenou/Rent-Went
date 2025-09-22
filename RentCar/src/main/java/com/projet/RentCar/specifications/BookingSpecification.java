package com.projet.RentCar.specifications;

import java.time.LocalDate;

import org.springframework.data.jpa.domain.Specification;

import com.projet.RentCar.models.Booking;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

public class BookingSpecification implements Specification<Booking> {
    
    private final Long vehiculeId;
    private final LocalDate startingDate;
    private final LocalDate endingDate;

    public BookingSpecification(Long vehiculeId, LocalDate startingDate, LocalDate endingDate) {
        this.vehiculeId = vehiculeId;
        this.startingDate = startingDate;
        this.endingDate = endingDate;
    }

    @SuppressWarnings("null")
    @Override
    public Predicate toPredicate(Root<Booking> root, CriteriaQuery<?> query, CriteriaBuilder builder) {
        Predicate predicate = builder.conjunction();

        if (vehiculeId != null) {
            predicate = builder.and(predicate, builder.equal(root.get("vehicule").get("id"), vehiculeId));
        }

        if (startingDate != null && endingDate != null) {
            Predicate dateOverlap = builder.and(
                    builder.lessThan(root.get("startingDate"), endingDate),
                    builder.greaterThan(root.get("endingDate"), startingDate));
            predicate = builder.and(predicate, dateOverlap);
        }

        return predicate;
    }
    
}
