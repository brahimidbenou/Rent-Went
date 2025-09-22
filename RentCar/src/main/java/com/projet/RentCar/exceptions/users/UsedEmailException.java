package com.projet.RentCar.exceptions.users;

public class UsedEmailException extends Exception {
    public UsedEmailException() {
        super("This email is used");
    }
}
