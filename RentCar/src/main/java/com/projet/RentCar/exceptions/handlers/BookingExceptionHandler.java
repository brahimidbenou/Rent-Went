package com.projet.RentCar.exceptions.handlers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.projet.RentCar.exceptions.bookings.AlreadyBookedException;
import com.projet.RentCar.exceptions.bookings.BookingNotFoundException;
import com.projet.RentCar.exceptions.bookings.NoBookingFoundException;

@ControllerAdvice
public class BookingExceptionHandler {
    
    @ExceptionHandler(AlreadyBookedException.class)
    public ResponseEntity<String> handleAlreadyBookedException(AlreadyBookedException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(ex.getMessage());
    }

    @ExceptionHandler(BookingNotFoundException.class)
    public ResponseEntity<String> handleBookingNotFoundException(BookingNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }

    @ExceptionHandler(NoBookingFoundException.class)
    public ResponseEntity<String> handleNoBookingFoundException(NoBookingFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
    }
}
