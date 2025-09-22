package com.projet.RentCar.mappers.vehiculeMappers;

import com.projet.RentCar.dtos.vehicules.VehiculeDto;
import com.projet.RentCar.models.Vehicule;

public class VehiculeMapper {
    static public Vehicule adaptToVehicule(VehiculeDto vehiculeDto) {
        Vehicule vehicule = new Vehicule();
        vehicule.setId(vehicule.getId());
        vehicule.setModel(vehiculeDto.getModel());
        vehicule.setType(vehiculeDto.getType());
        vehicule.setPoster(vehiculeDto.getPoster());
        vehicule.setPrice(vehiculeDto.getPrice());
        vehicule.setDescription(vehiculeDto.getDescription());
        vehicule.setOwner(vehiculeDto.getOwner());
        vehicule.setUserId(vehiculeDto.getUserId());
        vehicule.setLocation(vehiculeDto.getLocation());
        vehicule.setRating(vehiculeDto.getRating());
        return vehicule;
    }

    static public VehiculeDto adaptToVehiculeDto(Vehicule vehicule) {
        VehiculeDto vehiculeDto = new VehiculeDto();
        vehiculeDto.setId(vehicule.getId());
        vehiculeDto.setModel(vehicule.getModel());
        vehiculeDto.setType(vehicule.getType());
        vehiculeDto.setPoster(vehicule.getPoster());
        vehiculeDto.setPrice(vehicule.getPrice());
        vehiculeDto.setDescription(vehicule.getDescription());
        vehiculeDto.setOwner(vehicule.getOwner());
        vehiculeDto.setUserId(vehicule.getUserId());
        vehiculeDto.setLocation(vehicule.getLocation());
        vehiculeDto.setRating(vehicule.getRating());
        return vehiculeDto;
    }
}
