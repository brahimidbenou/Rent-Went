package com.projet.RentCar.dtos.vehicules;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public class VehiculeDto {
    private Long id;

    @NotBlank(message = "Model is mandatory")
    private String model;

    @NotBlank(message = "Type is mandatory")
    private String type;

    @NotBlank(message = "Poster is mandatory")
    private String poster;

    @NotBlank(message = "Owner is mandatory")
    private String owner;

    @NotNull(message = "userId is mandatory")
    @PositiveOrZero(message = "userId should be positive")
    private Long userId;

    @NotBlank(message = "Description is mandatory")
    private String description;

    @NotNull(message = "Price is mandatory")
    @PositiveOrZero(message = "Price should be positive")
    private double price;

    @NotBlank(message = "Location is mandatory")
    private String location;

    private double rating;

    public VehiculeDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getPoster() {
        return poster;
    }

    public void setPoster(String poster) {
        this.poster = poster;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
