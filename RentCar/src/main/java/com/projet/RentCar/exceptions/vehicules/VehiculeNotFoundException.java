package com.projet.RentCar.exceptions.vehicules;

public class VehiculeNotFoundException extends Exception {
    public VehiculeNotFoundException() {
        super("Vehicle not found");
    }
}
