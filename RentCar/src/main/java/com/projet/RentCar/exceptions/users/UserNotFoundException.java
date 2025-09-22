package com.projet.RentCar.exceptions.users;

public class UserNotFoundException extends Exception {
    public UserNotFoundException() {
        super("User not found");
    }
    
}
