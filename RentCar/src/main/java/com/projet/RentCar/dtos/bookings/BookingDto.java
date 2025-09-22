package com.projet.RentCar.dtos.bookings;

import java.time.LocalDate;

import jakarta.validation.constraints.NotNull;

public class BookingDto {
    private Long id;
    
    @NotNull
    private Long userId;

    @NotNull
    private Long vehiculeId;
    
    @NotNull
    private LocalDate startingDate;

    @NotNull
    private LocalDate endingDate;

    public BookingDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id; 
    }

    public LocalDate getStartingDate() {
        return startingDate;
    }

    public void setStartingDate(LocalDate startingDate) {
        this.startingDate = startingDate;
    }

    public LocalDate getEndingDate() {
        return endingDate;
    }

    public void setEndingDate(LocalDate endingDate) {
        this.endingDate = endingDate;
    }

    public Long getVehiculeId() {
        return vehiculeId;
    }

    public void setVehiculeId(Long vehiculeId) {
        this.vehiculeId = vehiculeId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    
}
