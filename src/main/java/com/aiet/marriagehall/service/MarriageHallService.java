 package com.aiet.marriagehall.service;

import com.aiet.marriagehalll.dto.HallBookingDTO;

import java.time.LocalDate;
import java.util.List;

public interface MarriageHallService {

    List<HallBookingDTO> all();

    HallBookingDTO get(Integer id);

    HallBookingDTO create(HallBookingDTO bookingDTO);

    HallBookingDTO update(Integer id, HallBookingDTO bookingDTO);

    void delete(Integer id);

    List<HallBookingDTO> dates(LocalDate start, LocalDate end);

    List<HallBookingDTO> capacity(Integer minCapacity);

    List<HallBookingDTO> status(String status);
}