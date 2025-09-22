package com.projet.RentCar.controllers;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.projet.RentCar.dtos.bookings.BookingDto;
import com.projet.RentCar.exceptions.bookings.AlreadyBookedException;
import com.projet.RentCar.exceptions.bookings.BookingNotFoundException;
import com.projet.RentCar.exceptions.bookings.NoBookingFoundException;
import com.projet.RentCar.exceptions.users.UserNotFoundException;
import com.projet.RentCar.exceptions.vehicules.VehiculeNotFoundException;
import com.projet.RentCar.services.BookingService;

import jakarta.validation.Valid;


@RestController
@RequestMapping("/bookings")
public class BookingController {
    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping("")
    public ResponseEntity<BookingDto> bookVehicule(@Valid @RequestBody BookingDto bookingDto) throws AlreadyBookedException, UserNotFoundException, VehiculeNotFoundException {
        BookingDto newBooking = bookingService.bookVehicle(bookingDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(newBooking);
    }

    @GetMapping("/page/{userId}")
    public ResponseEntity<Page<BookingDto>> getBookings(@PathVariable Long userId, @PageableDefault(size = 10) final Pageable pageable) throws NoBookingFoundException {
        return ResponseEntity.ok(bookingService.getBookings(userId, pageable));
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<BookingDto>> getBookings(@PathVariable Long userId) throws NoBookingFoundException {
        List<BookingDto> bookings = bookingService.getBookings(userId);
        return ResponseEntity.status(HttpStatus.OK).body(bookings);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelBooking(@PathVariable Long id) throws BookingNotFoundException {
        bookingService.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }
}
