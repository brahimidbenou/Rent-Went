package com.projet.RentCar.exceptions.bookings;

public class BookingNotFoundException extends Exception {
    public BookingNotFoundException() {
        super("Booking does not exist");
    }
}
