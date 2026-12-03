  package com.aiet.marriagehall.service;

import com.aiet.marriagehall.entity.MarriageHallBooking;
import com.aiet.marriagehall.repository.MarriageHallRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;

@Service
public class MarriageHallService {

    private final MarriageHallRepository repo;

    public MarriageHallService(MarriageHallRepository repo) {
        this.repo = repo;
    }

    public List<MarriageHallBooking> all() {
        return repo.findAll();
    }

    public MarriageHallBooking get(Integer id) {
        return repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking ID " + id + " was not found."));
    }

    @Transactional
    public MarriageHallBooking create(MarriageHallBooking booking) {
        validate(booking, null);
        return repo.save(booking);
    }

    @Transactional
    public MarriageHallBooking update(Integer id, MarriageHallBooking booking) {
        // Confirm that the booking exists before updating it.
        get(id);

        booking.setBookingID(id);
        validate(booking, id);

        return repo.save(booking);
    }

    @Transactional
    public void delete(Integer id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Booking ID " + id + " was not found.");
        }

        repo.deleteById(id);
    }

    private void validate(MarriageHallBooking booking, Integer currentId) {
        if (booking == null) {
            throw new IllegalArgumentException("Booking details are required.");
        }

        if (booking.getHallName() == null || booking.getHallName().isBlank()) {
            throw new IllegalArgumentException("Hall name is required.");
        }

        if (booking.getEventDate() == null
                || !booking.getEventDate().isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Event date must be a future date.");
        }

        if (booking.getHallCapacity() == null || booking.getHallCapacity() <= 50) {
            throw new IllegalArgumentException("Hall capacity must be greater than 50.");
        }

        if (booking.getRentAmount() == null
                || booking.getRentAmount().signum() <= 0) {
            throw new IllegalArgumentException("Rent amount must be greater than zero.");
        }

        // A cancelled booking does not block the hall/date.
        // When editing, ignore the booking currently being updated.
        List<MarriageHallBooking> sameHall =
                repo.findByHallNameIgnoreCase(booking.getHallName().trim());

        boolean conflict = sameHall.stream().anyMatch(existing ->
                existing.getEventDate() != null
                        && existing.getEventDate().equals(booking.getEventDate())
                        && !"CANCELLED".equalsIgnoreCase(existing.getBookingStatus())
                        && !Objects.equals(existing.getBookingID(), currentId)
        );

        if (conflict) {
            throw new IllegalArgumentException(
                    "This hall already has an active booking on the selected date.");
        }
    }

    public List<MarriageHallBooking> dates(LocalDate start, LocalDate end) {
        if (start == null || end == null || end.isBefore(start)) {
            throw new IllegalArgumentException(
                    "Please provide a valid start and end date.");
        }

        return repo.findByEventDateBetween(start, end);
    }

    public List<MarriageHallBooking> capacity(Integer min) {
        if (min == null || min < 51) {
            throw new IllegalArgumentException(
                    "Minimum capacity must be greater than 50.");
        }

        return repo.findByHallCapacityGreaterThanEqual(min);
    }

    public List<MarriageHallBooking> status(String status) {
        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException("Booking status is required.");
        }

        return repo.findByBookingStatusIgnoreCase(status.trim());
    }
}