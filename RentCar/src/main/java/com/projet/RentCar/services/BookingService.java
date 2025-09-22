package com.projet.RentCar.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.projet.RentCar.dtos.bookings.BookingDto;
import com.projet.RentCar.exceptions.bookings.AlreadyBookedException;
import com.projet.RentCar.exceptions.bookings.BookingNotFoundException;
import com.projet.RentCar.exceptions.bookings.NoBookingFoundException;
import com.projet.RentCar.exceptions.users.UserNotFoundException;
import com.projet.RentCar.exceptions.vehicules.VehiculeNotFoundException;
import com.projet.RentCar.mappers.bookingMappers.BookingMapper;
import com.projet.RentCar.models.Booking;
import com.projet.RentCar.models.User;
import com.projet.RentCar.models.Vehicule;
import com.projet.RentCar.repositories.BookingRepository;
import com.projet.RentCar.repositories.UserRepository;
import com.projet.RentCar.repositories.VehiculeRepository;
import com.projet.RentCar.specifications.BookingSpecificationsBuilder;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final VehiculeRepository vehiculeRepository;

    public BookingService(BookingRepository bookingRepository, UserRepository userRepository,
            VehiculeRepository vehiculeRepository) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.vehiculeRepository = vehiculeRepository;
    }

    public BookingDto bookVehicle(BookingDto bookingDto)
            throws AlreadyBookedException, UserNotFoundException, VehiculeNotFoundException {
        BookingSpecificationsBuilder builder = new BookingSpecificationsBuilder();
        Specification<Booking> spec = builder
                .with(bookingDto.getVehiculeId(), bookingDto.getStartingDate(), bookingDto.getEndingDate()).build();
        List<Booking> bookings = bookingRepository.findAll(spec);
        if (!bookings.isEmpty()) {
            throw new AlreadyBookedException(); // we need to get the start & the end
        }

        User user = userRepository.findById(bookingDto.getUserId()).orElse(null);
        if (user == null) {
            throw new UserNotFoundException();
        }

        Vehicule vehicule = vehiculeRepository.findById(bookingDto.getVehiculeId()).orElse(null);
        if (vehicule == null) {
            throw new VehiculeNotFoundException();
        }

        Booking booking = BookingMapper.adaptToBooking(bookingDto);
        booking.setUser(user);
        booking.setVehicule(vehicule);

        Booking savedbooking = bookingRepository.save(booking);
        return BookingMapper.adaptToBookingDto(savedbooking);
    }

    public Page<BookingDto> getBookings(Long userId, Pageable pageable) throws NoBookingFoundException {
        Page<Booking> bookings = bookingRepository.findByUserId(userId, pageable);
        if (bookings.isEmpty()) {
            throw new NoBookingFoundException();
        }
        return bookings.map(BookingMapper::adaptToBookingDto);
    }

    public List<BookingDto> getBookings(Long idUser) throws NoBookingFoundException {
        List<Booking> all = bookingRepository.findAll();
        if (all.isEmpty()) {
            throw new NoBookingFoundException();
        }
        List<BookingDto> bookingDtos = new ArrayList<>();
        for (Booking booking : all) {
            if (idUser.equals(booking.getUser().getId())) {
                bookingDtos.add(BookingMapper.adaptToBookingDto(booking));
            }
        }
        return bookingDtos;
    }

    public void cancelBooking(Long Id) throws BookingNotFoundException {
        Booking booking = bookingRepository.findById(Id).orElse(null);
        if (booking != null) {
            bookingRepository.delete(booking);
        } else {
            throw new BookingNotFoundException();
        }
    }
}
