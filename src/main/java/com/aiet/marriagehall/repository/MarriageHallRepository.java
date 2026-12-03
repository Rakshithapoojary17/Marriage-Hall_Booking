  package com.aiet.marriagehall.repository;

import com.aiet.marriagehall.entity.MarriageHallBooking;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface MarriageHallRepository
        extends JpaRepository<MarriageHallBooking, Integer> {

    // Find bookings between two event dates
    List<MarriageHallBooking> findByEventDateBetween(
            LocalDate start,
            LocalDate end
    );

    // Find bookings with capacity greater than or equal to the given capacity
    List<MarriageHallBooking> findByHallCapacityGreaterThanEqual(
            Integer capacity
    );

    // Find bookings by status, ignoring uppercase/lowercase differences
    List<MarriageHallBooking> findByBookingStatusIgnoreCase(
            String status
    );

    // Check whether a hall is already booked on a date,
    // excluding bookings with the given status
    boolean existsByHallNameIgnoreCaseAndEventDateAndBookingStatusNot(
            String hallName,
            LocalDate date,
            String status
    );

    // Find all bookings for a hall, ignoring uppercase/lowercase differences
    List<MarriageHallBooking> findByHallNameIgnoreCase(
            String hallName
    );
}