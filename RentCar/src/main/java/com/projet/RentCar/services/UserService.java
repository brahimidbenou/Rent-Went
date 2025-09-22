package com.projet.RentCar.services;

import java.util.List;
import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.projet.RentCar.dtos.users.UpdateUserDto;
import com.projet.RentCar.dtos.users.UserDto;
import com.projet.RentCar.exceptions.users.UsedEmailException;
import com.projet.RentCar.exceptions.users.UserNotFoundException;
import com.projet.RentCar.mappers.userMappers.UpdateUserMapper;
import com.projet.RentCar.mappers.userMappers.UserMapper;
import com.projet.RentCar.models.Booking;
import com.projet.RentCar.models.User;
import com.projet.RentCar.models.Vehicule;
import com.projet.RentCar.repositories.BookingRepository;
import com.projet.RentCar.repositories.UserRepository;
import com.projet.RentCar.repositories.VehiculeRepository;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final BookingRepository bookingRepository;
    private final VehiculeRepository vehiculeRepository;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder,
            BookingRepository bookingRepository, VehiculeRepository vehiculeRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.bookingRepository = bookingRepository;
        this.vehiculeRepository = vehiculeRepository;
    }

    public UserDto createUser(UserDto userDto) throws UsedEmailException {
        if (userRepository.existsByEmail(userDto.getEmail())) {
            throw new UsedEmailException();
        }
        User user = UserMapper.adaptToUser(userDto);
        String password = user.getPassword();
        String hashedPassword = passwordEncoder.encode(password);
        user.setPassword(hashedPassword);
        User sevedUser = userRepository.save(user);
        return UserMapper.adaptToUserDto(sevedUser);
    }

    public UserDto getUser(Long id) throws UserNotFoundException {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new UserNotFoundException();
        }
        return UserMapper.adaptToUserDto(user);
    }

    public UpdateUserDto updateUser(Long id, UpdateUserDto userDto) throws UserNotFoundException, UsedEmailException {
        Optional<User> optionalUser = userRepository.findById(id);
        if (optionalUser.isEmpty()) {
            throw new UserNotFoundException();
        }
        User user = optionalUser.get();
        String newPassword = userDto.getPassword();

        String hashedPassword = passwordEncoder.encode(newPassword);
        User newUser = UpdateUserMapper.adaptUserDto(userDto);
        if (!user.getEmail().equals(newUser.getEmail()) && userRepository.existsByEmail(newUser.getEmail())) {
            throw new UsedEmailException();
        }
        if (newPassword == null || newPassword.isEmpty()) {
            hashedPassword = user.getPassword();
        }
        user.setName(newUser.getName());
        user.setEmail(newUser.getEmail());
        user.setPassword(hashedPassword);
        userRepository.save(user);
        return UpdateUserMapper.adaptToUpdateUserDto(user);
    }

    public void deleteUser(Long id) throws UserNotFoundException {
        User user = userRepository.findById(id).orElse(null);
        if (user != null) {
            List<Booking> bookings = bookingRepository.findAll();
            for (Booking booking : bookings) {
                if (booking.getUser() != null && id.equals(booking.getUser().getId())) {
                    bookingRepository.delete(booking);
                }
            }
            List<Vehicule> vehicules = vehiculeRepository.findAll();
            for (Vehicule vehicule : vehicules) {
                if (vehicule.getUserId() != null && id.equals(vehicule.getUserId())) {
                    vehiculeRepository.delete(vehicule);
                }
            }
            userRepository.delete(user);
        } else {
            throw new UserNotFoundException();
        }
    }
}
