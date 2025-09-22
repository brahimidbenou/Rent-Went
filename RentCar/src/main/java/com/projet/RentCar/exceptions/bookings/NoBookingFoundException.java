package com.projet.RentCar.exceptions.bookings;

public class NoBookingFoundException extends Exception {
    public NoBookingFoundException() {
        super("No booking");
    }
}
