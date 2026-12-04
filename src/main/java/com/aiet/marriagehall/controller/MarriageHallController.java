 package com.aiet.marriagehall.controller;

import com.aiet.marriagehalll.dto.HallBookingDTO;
import com.aiet.marriagehall.service.MarriageHallService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/hall-bookings")
public class MarriageHallController {

    private final MarriageHallService service;

    public MarriageHallController(MarriageHallService service) {
        this.service = service;
    }

    @GetMapping
    public List<HallBookingDTO> all() {
        return service.all();
    }

    @GetMapping("/{id}")
    public HallBookingDTO get(@PathVariable Integer id) {
        return service.get(id);
    }

    @PostMapping
    public ResponseEntity<HallBookingDTO> add(@Valid @RequestBody HallBookingDTO booking) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(booking));
    }

    @PutMapping("/{id}")
    public HallBookingDTO update(@PathVariable Integer id, @Valid @RequestBody HallBookingDTO booking) {
        return service.update(id, booking);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/dates")
    public List<HallBookingDTO> dates(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return service.dates(start, end);
    }

    @GetMapping("/reports/capacity")
    public List<HallBookingDTO> capacity(@RequestParam Integer minCapacity) {
        return service.capacity(minCapacity);
    }

    @GetMapping("/reports/status")
    public List<HallBookingDTO> status(@RequestParam String status) {
        return service.status(status);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationErrors(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream()
                .map(FieldError::getDefaultMessage)
                .filter(msg -> msg != null && !msg.isBlank())
                .findFirst()
                .orElse("Invalid booking details.");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", message));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, String>> handleInvalidJson(HttpMessageNotReadableException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", "Invalid input format. Please check date and numeric values."));
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> errors(RuntimeException e) {
        HttpStatus status = e instanceof IllegalArgumentException
                ? HttpStatus.BAD_REQUEST
                : (e.getMessage() != null && e.getMessage().toLowerCase().contains("not found")
                        ? HttpStatus.NOT_FOUND
                        : HttpStatus.BAD_REQUEST);
        return ResponseEntity.status(status)
                .body(Map.of("message", e.getMessage() == null ? "Request failed" : e.getMessage()));
    }
}