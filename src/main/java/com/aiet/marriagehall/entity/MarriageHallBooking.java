 package com.aiet.marriagehall.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "MarriageHallBookings")
public class MarriageHallBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "BookingID")
    private Integer bookingID;

    @NotBlank
    @Size(max = 100)
    @Pattern(regexp = "^[A-Za-z]+$")
    @Column(name = "CustomerName", nullable = false, length = 100)
    private String customerName;

    @NotBlank
    @Size(max = 100)
    @Column(name = "HallName", nullable = false, length = 100)
    private String hallName;

    @NotNull
    @Future
    @Column(name = "EventDate", nullable = false)
    private LocalDate eventDate;

    @NotNull
    @Min(51)
    @Column(name = "HallCapacity", nullable = false)
    private Integer hallCapacity;

    @NotNull
    @DecimalMin(value = "0.00", inclusive = false)
    @Column(name = "RentAmount", nullable = false, precision = 10, scale = 2)
    private BigDecimal rentAmount;

    @NotBlank
    @Pattern(regexp = "CONFIRMED|PENDING|CANCELLED")
    @Column(name = "BookingStatus", nullable = false, length = 20)
    private String bookingStatus = "PENDING";

    public Integer getBookingID() {
        return bookingID;
    }

    public void setBookingID(Integer v) {
        bookingID = v;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String v) {
        customerName = v;
    }

    public String getHallName() {
        return hallName;
    }

    public void setHallName(String v) {
        hallName = v;
    }

    public LocalDate getEventDate() {
        return eventDate;
    }

    public void setEventDate(LocalDate v) {
        eventDate = v;
    }

    public Integer getHallCapacity() {
        return hallCapacity;
    }

    public void setHallCapacity(Integer v) {
        hallCapacity = v;
    }

    public BigDecimal getRentAmount() {
        return rentAmount;
    }

    public void setRentAmount(BigDecimal v) {
        rentAmount = v;
    }

    public String getBookingStatus() {
        return bookingStatus;
    }

    public void setBookingStatus(String v) {
        bookingStatus = v;
    }
}