package com.example.electricity.controller;

import com.example.electricity.dto.BillDto;
import com.example.electricity.dto.CustomerDto;
import com.example.electricity.dto.MeterDto;
import com.example.electricity.model.*;
import com.example.electricity.service.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/bills")
public class BillController {

    @Autowired private BillService billService;

    @GetMapping
    public ResponseEntity<?> list() {
        List<Bill> list = billService.list();
        List<BillDto> dtos = list.stream().map(this::mapToDto).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody BillDto dto) {
        try {
            Bill created = billService.create(dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(mapToDto(created));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable Long id) {
        Optional<Bill> b = billService.getById(id);
        if (b.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Bill not found"));
        }
        return ResponseEntity.ok(mapToDto(b.get()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        try {
            billService.delete(id);
            return ResponseEntity.ok(Map.of("message", "Bill deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<?> pay(@PathVariable Long id) {
        try {
            Bill updated = billService.markPaid(id);
            return ResponseEntity.ok(mapToDto(updated));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ New search endpoint (search by BillCode, Month, Year)
@GetMapping("/search")
public ResponseEntity<?> searchBill(
        @RequestParam(required = false) Long billId,
        @RequestParam(required = false) Integer month,
        @RequestParam(required = false) Integer year) {

    if (billId == null) {
        return ResponseEntity.badRequest().body(Map.of("error", "Bill ID is required"));
    }

    List<Bill> bills;
    if (month != null && year != null) {
        bills = billService.findByBillIdAndMonthAndYear(billId, month, year);
    } else {
        bills = billService.findByBillId(billId);
    }

    if (bills.isEmpty()) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "No bills found"));
    }

    List<BillDto> dtos = bills.stream().map(this::mapToDto).collect(Collectors.toList());
    return ResponseEntity.ok(dtos);
}


    // ✅ DTO Mapper
    private BillDto mapToDto(Bill bill) {
        BillDto dto = new BillDto();
        dto.setId(bill.getId());  // Bill ID used as unique identifier
         dto.setUnitsConsumed(bill.getUnitsConsumed());
         dto.setRatePerUnit(bill.getRatePerUnit());
         dto.setAmount(bill.getAmount());
        dto.setStatus(bill.getStatus());
        dto.setMonth(bill.getMonth());
        dto.setYear(bill.getYear());
         dto.setGeneratedOn(bill.getGeneratedOn());


        if (bill.getMeter() != null) {
            MeterDto md = new MeterDto();
            md.setId(bill.getMeter().getId());
            md.setMeterNumber(bill.getMeter().getMeterNumber());
            dto.setMeter(md);
        }

        if (bill.getCustomer() != null) {
            CustomerDto cd = new CustomerDto();
            cd.setId(bill.getCustomer().getId());
            cd.setName(bill.getCustomer().getName());
            cd.setEmail(bill.getCustomer().getEmail());
            cd.setPhone(bill.getCustomer().getPhone());
            cd.setAddress(bill.getCustomer().getAddress());
            dto.setCustomer(cd);
        }

        return dto;
    }
}
