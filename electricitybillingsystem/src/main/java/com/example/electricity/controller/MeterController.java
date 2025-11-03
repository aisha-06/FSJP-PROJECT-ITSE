package com.example.electricity.controller;

import com.example.electricity.dto.MeterDto;
import com.example.electricity.model.Meter;
import com.example.electricity.service.MeterService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/meters")
public class MeterController {
    @Autowired private MeterService meterService;

    @GetMapping
    public ResponseEntity<?> list() {
        List<Meter> list = meterService.list();
        List<MeterDto> dtos = list.stream().map(m -> {
            MeterDto d = new MeterDto();
            d.setId(m.getId()); d.setMeterNumber(m.getMeterNumber()); d.setUnitsConsumed(m.getUnitsConsumed());
            d.setCustomerId(m.getCustomer() != null ? m.getCustomer().getId() : null);
            return d;
        }).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody MeterDto dto) {
        try {
            Meter saved = meterService.create(dto);
            dto.setId(saved.getId());
            dto.setUnitsConsumed(saved.getUnitsConsumed());
            return ResponseEntity.status(HttpStatus.CREATED).body(dto);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        try {
            meterService.delete(id);
            return ResponseEntity.ok(Map.of("message", "Meter deleted"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", e.getMessage()));
        }
    }
}
