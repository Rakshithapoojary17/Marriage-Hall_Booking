 package com.aiet.marriagehall.repository;

import com.aiet.marriagehall.entity.MarriageHallBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MarriageHallRepository extends JpaRepository<MarriageHallBooking, Integer> {

    List<MarriageHallBooking> findByEventDateBetween(
            LocalDate start,
            LocalDate end
    );

    List<MarriageHallBooking> findByHallCapacityGreaterThanEqual(
            Integer capacity
    );

    List<MarriageHallBooking> findByBookingStatusIgnoreCase(
            String status
    );

    boolean existsByHallNameIgnoreCaseAndEventDateAndBookingStatusNot(
            String hallName,
            LocalDate date,
            String status
    );

    List<MarriageHallBooking> findByHallNameIgnoreCase(
            String hallName
    );
}