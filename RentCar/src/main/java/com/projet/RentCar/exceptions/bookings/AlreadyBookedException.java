package com.projet.RentCar.exceptions.bookings;

public class AlreadyBookedException extends Exception {
    public AlreadyBookedException() {
        super("This date already taken");
    }
}
