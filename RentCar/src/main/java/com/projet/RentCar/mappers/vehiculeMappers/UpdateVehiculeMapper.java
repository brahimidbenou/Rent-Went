package com.projet.RentCar.mappers.vehiculeMappers;

import com.projet.RentCar.dtos.vehicules.UpdateVehiculeDto;
import com.projet.RentCar.models.Vehicule;

public class UpdateVehiculeMapper {
    public static UpdateVehiculeDto adaptToUpdateVehiculeDto(Vehicule vehicule) {
        if (vehicule == null) {
            return null;
        }
        UpdateVehiculeDto updateVehiculeDto = new UpdateVehiculeDto();
        updateVehiculeDto.setId(vehicule.getId());
        updateVehiculeDto.setModel(vehicule.getModel());
        updateVehiculeDto.setType(vehicule.getType());
        updateVehiculeDto.setPoster(vehicule.getPoster());
        updateVehiculeDto.setOwner(vehicule.getOwner());
        updateVehiculeDto.setUserId(vehicule.getUserId());
        updateVehiculeDto.setDescription(vehicule.getDescription());
        updateVehiculeDto.setPrice(vehicule.getPrice());
        updateVehiculeDto.setLocation(vehicule.getLocation());
        updateVehiculeDto.setRating(vehicule.getRating());
        return updateVehiculeDto;
    }

    public static Vehicule adaptToVehicule(UpdateVehiculeDto updateVehiculeDto) {
        if (updateVehiculeDto == null) {
            return null;
        }
        Vehicule vehicule = new Vehicule();
        vehicule.setId(updateVehiculeDto.getId());
        vehicule.setModel(updateVehiculeDto.getModel());
        vehicule.setType(updateVehiculeDto.getType());
        vehicule.setPoster(updateVehiculeDto.getPoster());
        vehicule.setOwner(updateVehiculeDto.getOwner());
        vehicule.setUserId(updateVehiculeDto.getUserId());
        vehicule.setDescription(updateVehiculeDto.getDescription());
        vehicule.setPrice(updateVehiculeDto.getPrice());
        vehicule.setLocation(updateVehiculeDto.getLocation());
        vehicule.setRating(updateVehiculeDto.getRating());
        return vehicule;
    }
}
