 package com.aiet.marriagehall.controller;

import com.aiet.marriagehall.entity.MarriageHallBooking;
import com.aiet.marriagehall.service.MarriageHallService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/v1/hall-bookings")
public class MarriageHallController {

    private final MarriageHallService service;

    public MarriageHallController(MarriageHallService s) {
        service = s;
    }

    @GetMapping
    public List<MarriageHallBooking> all() {
        return service.all();
    }

    @GetMapping("/{id}")
    public MarriageHallBooking get(@PathVariable Integer id) {
        return service.get(id);
    }

    @PostMapping
    public ResponseEntity<MarriageHallBooking> add(
            @Valid @RequestBody MarriageHallBooking b) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(b));
    }

    @PutMapping("/{id}")
    public MarriageHallBooking update(
            @PathVariable Integer id,
            @Valid @RequestBody MarriageHallBooking b) {
        return service.update(id, b);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/dates")
    public List<MarriageHallBooking> dates(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return service.dates(start, end);
    }

    @GetMapping("/reports/capacity")
    public List<MarriageHallBooking> capacity(@RequestParam Integer minCapacity) {
        return service.capacity(minCapacity);
    }

    @GetMapping("/reports/status")
    public List<MarriageHallBooking> status(@RequestParam String status) {
        return service.status(status);
    }

    @ExceptionHandler({RuntimeException.class, IllegalArgumentException.class})
    public ResponseEntity<Map<String, String>> errors(RuntimeException e) {

        HttpStatus status = e instanceof IllegalArgumentException
                ? HttpStatus.BAD_REQUEST
                : (e.getMessage() != null && e.getMessage().contains("not found")
                    ? HttpStatus.NOT_FOUND
                    : HttpStatus.BAD_REQUEST);

        return ResponseEntity.status(status).body(
                Map.of("message",
                        e.getMessage() == null ? "Request failed" : e.getMessage()));
    }
}