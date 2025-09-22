package com.projet.RentCar.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.projet.RentCar.dtos.vehicules.UpdateVehiculeDto;
import com.projet.RentCar.dtos.vehicules.VehiculeDto;
import com.projet.RentCar.exceptions.vehicules.NoVehiculeFoundException;
import com.projet.RentCar.exceptions.vehicules.VehiculeNotFoundException;
import com.projet.RentCar.mappers.vehiculeMappers.VehiculeMapper;
import com.projet.RentCar.mappers.vehiculeMappers.UpdateVehiculeMapper;
import com.projet.RentCar.models.Booking;
import com.projet.RentCar.models.Vehicule;
import com.projet.RentCar.repositories.BookingRepository;
import com.projet.RentCar.repositories.VehiculeRepository;
import com.projet.RentCar.specifications.VehiculeSpecificationsBuilder;

@Service
public class VehiculeService {
    private final VehiculeRepository vehiculeRepository;
    private final BookingRepository bookingRepository;

    public VehiculeService(VehiculeRepository vehiculeRepository, BookingRepository bookingRepository) {
        this.vehiculeRepository = vehiculeRepository;
        this.bookingRepository = bookingRepository;
    }

    public VehiculeDto createVehicule(VehiculeDto vehiculeDto) {
        Vehicule vehicule = VehiculeMapper.adaptToVehicule(vehiculeDto);
        Vehicule savedVehicule = vehiculeRepository.save(vehicule);
        return VehiculeMapper.adaptToVehiculeDto(savedVehicule);
    }

    public Page<VehiculeDto> getVehiculesPage(Pageable pageable) throws NoVehiculeFoundException {
        Page<Vehicule> pageVehicules = vehiculeRepository.findAll(pageable);
        if (pageVehicules.isEmpty()) {
            throw new NoVehiculeFoundException();
        }
        return pageVehicules.map(VehiculeMapper::adaptToVehiculeDto);
    }

    public VehiculeDto getVehicule(Long id) throws VehiculeNotFoundException {
        Vehicule vehicule = vehiculeRepository.findById(id).orElse(null);
        if (vehicule == null) {
            throw new VehiculeNotFoundException();
        }
        return VehiculeMapper.adaptToVehiculeDto(vehicule);
    }

    public List<VehiculeDto> searchVehicules(String search) throws NoVehiculeFoundException {
        VehiculeSpecificationsBuilder builder = new VehiculeSpecificationsBuilder();
        Specification<Vehicule> spec = builder.withSearchTerm(search).build();
        List<Vehicule> vehicules = vehiculeRepository.findAll(spec);
        if (vehicules.isEmpty()) {
            throw new NoVehiculeFoundException();
        }
        List<VehiculeDto> vehiculeDtos = new ArrayList<>();
        for (Vehicule vehicule : vehicules) {
            vehiculeDtos.add(VehiculeMapper.adaptToVehiculeDto(vehicule));
        }
        return vehiculeDtos;
    }

    public List<VehiculeDto> getVehiculebyLocation(String location) throws NoVehiculeFoundException {
        List<Vehicule> vehicules = vehiculeRepository.findByLocation(location).orElse(null);
        if (vehicules == null) {
            throw new NoVehiculeFoundException();
        }
        List<VehiculeDto> vehiculeDtos = new ArrayList<>();
        for (Vehicule vehicule : vehicules) {
            vehiculeDtos.add(VehiculeMapper.adaptToVehiculeDto(vehicule));
        }
        return vehiculeDtos;
    }

    public Page<VehiculeDto> getMyVehicules(Long userId, Pageable pageable) throws NoVehiculeFoundException {
        Page<Vehicule> vehicules = vehiculeRepository.findAllByUserId(userId, pageable);
        if (vehicules == null || vehicules.isEmpty()) {
            throw new NoVehiculeFoundException();
        }
        return vehicules.map(VehiculeMapper::adaptToVehiculeDto);
    }

    public UpdateVehiculeDto updateVehicule(Long id, UpdateVehiculeDto vehiculeDto) throws VehiculeNotFoundException {
        Vehicule vehicule = vehiculeRepository.findById(id).orElse(null);
        if (vehicule == null) {
            throw new VehiculeNotFoundException();
        }
        vehicule = UpdateVehiculeMapper.adaptToVehicule(vehiculeDto);
        vehiculeRepository.save(vehicule);
        return vehiculeDto;
    }

    public void updateVehiculeRating(Long id, double rating) throws VehiculeNotFoundException {
        Vehicule vehicule = vehiculeRepository.findById(id).orElse(null);
        if (vehicule != null) {
            vehicule.setRatingCount(vehicule.getRatingCount() + 1);
            double newRating = (vehicule.getRating() * (vehicule.getRatingCount() - 1) + rating)
                    / vehicule.getRatingCount();
            vehicule.setRating(newRating);
            vehiculeRepository.save(vehicule);
        } else {
            throw new VehiculeNotFoundException();
        }
    }

    public void deleteVehicule(Long id) throws VehiculeNotFoundException {
        Vehicule vehicule = vehiculeRepository.findById(id).orElse(null);
        if (vehicule != null) {
            List<Booking> bookings = bookingRepository.findAll();
            for (Booking booking : bookings) {
                if (booking.getVehicule() != null && id.equals(booking.getVehicule().getId())) {
                    bookingRepository.delete(booking);
                }
            }
            vehiculeRepository.delete(vehicule);
        } else {
            throw new VehiculeNotFoundException();
        }
    }
}
