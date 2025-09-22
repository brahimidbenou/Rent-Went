package com.projet.RentCar.models;

import java.util.Set;

import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

@Table(name = "Vehicules")
@Entity
public class Vehicule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Model is mandatory")
    @Column(nullable = false)
    private String model;

    @NotBlank(message = "Type is mandatory")
    @Column(nullable = false)
    private String type;

    @NotBlank(message = "Poster is mandatory")
    @Column(nullable = false)
    private String poster;

    @NotBlank(message = "Owner is mandatory")
    @Column(nullable = false)
    private String owner;

    @NotNull(message = "Price is mandatory")
    @PositiveOrZero(message = "Price should be positive")
    @Column(nullable = false)
    private Long userId;

    @NotBlank(message = "Description is mandatory")
    @Column(nullable = false)
    private String description;

    @NotNull(message = "Price is mandatory")
    @PositiveOrZero(message = "Price should be positive")
    @Column(nullable = false)
    private double price;

    @NotBlank(message = "Location is mandatory")
    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private double rating = 0.0;

    @Column(nullable = false)
    private int ratingCount = 0;

    @OneToMany(mappedBy = "vehicule")
    @JsonManagedReference
    private Set<Booking> bookings;

    public Vehicule(String model, String type, String poster, String owner, Long userId, String description,
            double price, String location, double rating) {
        this.model = model;
        this.type = type;
        this.poster = poster;
        this.owner = owner;
        this.userId = userId;
        this.description = description;
        this.price = price;
        this.location = location;
        this.rating = rating;
    }

    public Vehicule() {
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

    public int getRatingCount() {
        return ratingCount;
    }

    public void setRatingCount(int ratingCount) {
        this.ratingCount = ratingCount;
    }

    public Set<Booking> getBookings() {
        return bookings;
    }

    public void setBookings(Set<Booking> bookings) {
        this.bookings = bookings;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long UserId) {
        this.userId = UserId;
    }
}
