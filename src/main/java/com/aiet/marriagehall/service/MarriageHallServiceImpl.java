 package com.aiet.marriagehall.service;

import com.aiet.marriagehalll.dto.HallBookingDTO;
import com.aiet.marriagehall.entity.MarriageHallBooking;
import com.aiet.marriagehall.repository.MarriageHallRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Service
public class MarriageHallServiceImpl implements MarriageHallService {

    private final MarriageHallRepository repo;

    public MarriageHallServiceImpl(MarriageHallRepository repo) {
        this.repo = repo;
    }

    @Override
    public List<HallBookingDTO> all() {
        return repo.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public HallBookingDTO get(Integer id) {
        MarriageHallBooking booking = repo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Booking ID " + id + " was not found."));
        return toDTO(booking);
    }

    @Override
    @Transactional
    public HallBookingDTO create(HallBookingDTO bookingDTO) {
        validate(bookingDTO, null);
        MarriageHallBooking saved = repo.save(toEntity(bookingDTO));
        return toDTO(saved);
    }

    @Override
    @Transactional
    public HallBookingDTO update(Integer id, HallBookingDTO bookingDTO) {
        get(id);
        bookingDTO.setBookingID(id);
        validate(bookingDTO, id);

        MarriageHallBooking entity = toEntity(bookingDTO);
        entity.setBookingID(id);
        MarriageHallBooking updated = repo.save(entity);
        return toDTO(updated);
    }

    @Override
    @Transactional
    public void delete(Integer id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Booking ID " + id + " was not found.");
        }
        repo.deleteById(id);
    }

    @Override
    public List<HallBookingDTO> dates(LocalDate start, LocalDate end) {
        if (start == null || end == null || end.isBefore(start)) {
            throw new IllegalArgumentException("Please provide a valid start and end date.");
        }
        return repo.findByEventDateBetween(start, end).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<HallBookingDTO> capacity(Integer minCapacity) {
        if (minCapacity == null || minCapacity < 51) {
            throw new IllegalArgumentException("Minimum capacity must be greater than 50.");
        }
        return repo.findByHallCapacityGreaterThanEqual(minCapacity).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<HallBookingDTO> status(String status) {
        if (status == null || status.isBlank()) {
            throw new IllegalArgumentException("Booking status is required.");
        }
        return repo.findByBookingStatusIgnoreCase(status.trim()).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    private void validate(HallBookingDTO booking, Integer currentId) {
        if (booking == null) {
            throw new IllegalArgumentException("Booking details are required.");
        }
        if (booking.getCustomerName() == null || booking.getCustomerName().isBlank()) {
            throw new IllegalArgumentException("Customer name is required.");
        }
        if (!booking.getCustomerName().trim().matches("^[A-Za-z]+$")) {
            throw new IllegalArgumentException("Customer name must contain only letters (A-Z, a-z).");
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

        String normalizedStatus = booking.getBookingStatus() == null
                ? "PENDING"
                : booking.getBookingStatus().trim().toUpperCase();
        if (!normalizedStatus.equals("CONFIRMED")
                && !normalizedStatus.equals("PENDING")
                && !normalizedStatus.equals("CANCELLED")) {
            throw new IllegalArgumentException(
                    "Booking status must be CONFIRMED, PENDING, or CANCELLED.");
        }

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

    private HallBookingDTO toDTO(MarriageHallBooking entity) {
        HallBookingDTO dto = new HallBookingDTO();
        dto.setBookingID(entity.getBookingID());
        dto.setCustomerName(entity.getCustomerName());
        dto.setHallName(entity.getHallName());
        dto.setEventDate(entity.getEventDate());
        dto.setHallCapacity(entity.getHallCapacity());
        dto.setRentAmount(entity.getRentAmount());
        dto.setBookingStatus(entity.getBookingStatus());
        return dto;
    }

    private MarriageHallBooking toEntity(HallBookingDTO dto) {
        MarriageHallBooking entity = new MarriageHallBooking();
        entity.setBookingID(dto.getBookingID());
        entity.setCustomerName(dto.getCustomerName().trim());
        entity.setHallName(dto.getHallName().trim());
        entity.setEventDate(dto.getEventDate());
        entity.setHallCapacity(dto.getHallCapacity());
        entity.setRentAmount(dto.getRentAmount());
        entity.setBookingStatus(
                dto.getBookingStatus() == null
                        ? "PENDING"
                        : dto.getBookingStatus().trim().toUpperCase());
        return entity;
    }
}