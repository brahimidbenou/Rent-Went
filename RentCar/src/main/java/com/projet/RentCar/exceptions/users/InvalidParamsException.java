package com.projet.RentCar.exceptions.users;

public class InvalidParamsException extends Exception {
    public InvalidParamsException() {
        super("Invalid email or password");
    }
}
