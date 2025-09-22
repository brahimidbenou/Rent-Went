package com.projet.RentCar.exceptions.vehicules;

public class NoVehiculeFoundException extends Exception {
    public NoVehiculeFoundException() {
        super("No vehicle found");
    }
}
