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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.projet.RentCar.dtos.vehicules.UpdateVehiculeDto;
import com.projet.RentCar.dtos.vehicules.VehiculeDto;
import com.projet.RentCar.exceptions.vehicules.NoVehiculeFoundException;
import com.projet.RentCar.exceptions.vehicules.VehiculeNotFoundException;
import com.projet.RentCar.services.VehiculeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/vehicules")
public class VehiculeController {
    private final VehiculeService vehiculeService;

    public VehiculeController(VehiculeService vehiculeService) {
        this.vehiculeService = vehiculeService;
    }

    @PostMapping("")
    public ResponseEntity<VehiculeDto> createVehicule(@Valid @RequestBody VehiculeDto vehiculeDto) {
        VehiculeDto createdVehicule = vehiculeService.createVehicule(vehiculeDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdVehicule);
    }

    @GetMapping("/page")
    public ResponseEntity<Page<VehiculeDto>> getVehicules(@PageableDefault(size = 10) final Pageable pageable)
            throws NoVehiculeFoundException {
        return ResponseEntity.ok(vehiculeService.getVehiculesPage(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<VehiculeDto> getVehicule(@PathVariable Long id) throws VehiculeNotFoundException {
        return ResponseEntity.ok(vehiculeService.getVehicule(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<VehiculeDto>> searchVehicules(
            @RequestParam(value = "search", required = false) String search) throws NoVehiculeFoundException {
        return ResponseEntity.ok(vehiculeService.searchVehicules(search));
    }

    @GetMapping("/location")
    public ResponseEntity<List<VehiculeDto>> getVehiculebyLocation(@RequestParam String location)
            throws NoVehiculeFoundException {
        return ResponseEntity.ok(vehiculeService.getVehiculebyLocation(location));
    }

    @GetMapping("/myVehicules/{userId}")
    public ResponseEntity<Page<VehiculeDto>> getMyVehicules(@PathVariable Long userId, 
            @PageableDefault(size = 10) final Pageable pageable) throws NoVehiculeFoundException {
        return ResponseEntity.ok(vehiculeService.getMyVehicules(userId, pageable));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<UpdateVehiculeDto> updateVehicule(@PathVariable Long id,
            @Valid @RequestBody UpdateVehiculeDto vehiculeDto) throws VehiculeNotFoundException {
        return ResponseEntity.ok(vehiculeService.updateVehicule(id, vehiculeDto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicule(@PathVariable Long id) throws VehiculeNotFoundException {
        vehiculeService.deleteVehicule(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/rate/{id}")
    public ResponseEntity<Void> updateVehiculeRating(@PathVariable Long id, @RequestParam double rating)
            throws VehiculeNotFoundException {
        vehiculeService.updateVehiculeRating(id, rating);
        return ResponseEntity.ok().build();
    }
}