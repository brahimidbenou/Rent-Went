package com.projet.RentCar.mappers.userMappers;

import com.projet.RentCar.dtos.users.UserDto;
import com.projet.RentCar.models.User;

public class UserMapper {
    static public UserDto adaptToUserDto(User user) {
        UserDto userDto = new UserDto();
        userDto.setName(user.getName());
        userDto.setEmail(user.getEmail());
        userDto.setPassword(user.getPassword());
        userDto.setBookings(user.getBookings());
        return userDto;
    }

    static public User adaptToUser(UserDto userDto) {
        User user = new User();
        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setPassword(userDto.getPassword());
        user.setBookings(userDto.getBookings());
        return user;
    }
}
