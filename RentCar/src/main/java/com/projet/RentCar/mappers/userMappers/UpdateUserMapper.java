package com.projet.RentCar.mappers.userMappers;

import com.projet.RentCar.dtos.users.UpdateUserDto;
import com.projet.RentCar.models.User;

public class UpdateUserMapper {
    static public UpdateUserDto adaptToUpdateUserDto(User user) {
        UpdateUserDto updateUserDto = new UpdateUserDto();
        updateUserDto.setName(user.getName());
        updateUserDto.setEmail(user.getEmail());
        updateUserDto.setPassword(user.getPassword());
        return updateUserDto;
    }

    static public User adaptUserDto(UpdateUserDto updateUserDto) {
        User user = new User();
        user.setName(updateUserDto.getName());
        user.setEmail(updateUserDto.getEmail());
        user.setPassword(updateUserDto.getPassword());
        return user;
    }
}
