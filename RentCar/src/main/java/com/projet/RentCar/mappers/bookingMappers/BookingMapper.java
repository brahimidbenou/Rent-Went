package com.projet.RentCar.mappers.bookingMappers;

import com.projet.RentCar.dtos.bookings.BookingDto;
import com.projet.RentCar.models.Booking;

public class BookingMapper {
    static public Booking adaptToBooking(BookingDto bookingDto) {
        Booking booking = new Booking();
        booking.setId(bookingDto.getId());
        booking.setStartingDate(bookingDto.getStartingDate());
        booking.setEndingDate(bookingDto.getEndingDate());
        return booking;
    }

    static public BookingDto adaptToBookingDto(Booking booking) {
        BookingDto bookingDto = new BookingDto();
        bookingDto.setId(booking.getId());
        bookingDto.setUserId(booking.getUser().getId());
        bookingDto.setVehiculeId(booking.getVehicule().getId());
        bookingDto.setStartingDate(booking.getStartingDate());
        bookingDto.setEndingDate(booking.getEndingDate());
        return bookingDto;
    }
}
