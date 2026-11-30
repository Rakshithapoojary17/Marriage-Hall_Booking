 package com.aiet.marriagehall.service;

import com.aiet.marriagehall.entity.MarriageHallBooking;
import com.aiet.marriagehall.repository.MarriageHallRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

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
        return repo.findById(id).orElseThrow(
                () -> new RuntimeException("Booking ID " + id + " was not found."));
    }

    @Transactional
    public MarriageHallBooking create(MarriageHallBooking b) {
        validate(b, null);
        return repo.save(b);
    }

    @Transactional
    public MarriageHallBooking update(Integer id, MarriageHallBooking b) {
        MarriageHallBooking old = get(id);
        b.setBookingID(id);
        validate(b, id);
        return repo.save(b);
    }

    public void delete(Integer id) {
        if (!repo.existsById(id))
            throw new RuntimeException("Booking ID " + id + " was not found.");

        repo.deleteById(id);
    }

    private void validate(MarriageHallBooking b, Integer currentId) {

        if (b.getEventDate() == null || !b.getEventDate().isAfter(LocalDate.now()))
            throw new IllegalArgumentException("Event date must be a future date.");

        if (b.getHallCapacity() == null || b.getHallCapacity() <= 50)
            throw new IllegalArgumentException("Hall capacity must be greater than 50.");

        if (b.getRentAmount() == null || b.getRentAmount().signum() <= 0)
            throw new IllegalArgumentException("Rent amount must be greater than zero.");

        // Cancelled reservations do not block a hall/date. Exclude the current record while editing.

        List<MarriageHallBooking> sameHall =
                repo.findByHallNameIgnoreCase(b.getHallName());

        boolean conflict = sameHall.stream().anyMatch(x ->
                x.getEventDate().equals(b.getEventDate())
                        && !"CANCELLED".equalsIgnoreCase(x.getBookingStatus())
                        && !java.util.Objects.equals(x.getBookingID(), currentId));

        if (conflict)
            throw new IllegalArgumentException(
                    "This hall already has an active booking on the selected date.");
    }

    public List<MarriageHallBooking> dates(LocalDate start, LocalDate end) {
        if (start == null || end == null || end.isBefore(start))
            throw new IllegalArgumentException(
                    "Please provide a valid start and end date.");

        return repo.findByEventDateBetween(start, end);
    }

    public List<MarriageHallBooking> capacity(Integer min) {
        if (min == null || min < 51)
            throw new IllegalArgumentException(
                    "Minimum capacity must be greater than 50.");

        return repo.findByHallCapacityGreaterThanEqual(min);
    }

    public List<MarriageHallBooking> status(String s) {
        if (s == null || s.isBlank())
            throw new IllegalArgumentException("Booking status is required.");

        return repo.findByBookingStatusIgnoreCase(s.trim());
    }
}