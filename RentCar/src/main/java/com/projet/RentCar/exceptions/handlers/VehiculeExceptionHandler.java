package com.projet.RentCar.exceptions.handlers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.projet.RentCar.exceptions.vehicules.NoVehiculeFoundException;
import com.projet.RentCar.exceptions.vehicules.VehiculeNotFoundException;

@ControllerAdvice
public class VehiculeExceptionHandler {
    
    @ExceptionHandler(NoVehiculeFoundException.class)
    public ResponseEntity<String> handleNoVehiculeFoundException(NoVehiculeFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }

    @ExceptionHandler(VehiculeNotFoundException.class)
    public ResponseEntity<String> handleVehiculeNotFoundException(VehiculeNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }

}
