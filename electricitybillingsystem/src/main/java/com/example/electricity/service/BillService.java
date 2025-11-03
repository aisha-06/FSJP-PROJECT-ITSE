package com.example.electricity.service;

import com.example.electricity.dto.BillDto;
import com.example.electricity.model.*;
import com.example.electricity.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.*;


@Service
public class BillService {

    @Autowired private BillRepository billRepository;
    @Autowired private MeterRepository meterRepository;
    @Autowired private CustomerRepository customerRepository;

    private static final double DEFAULT_RATE = 5.0;

    public List<Bill> list() {
        return billRepository.findAll();
    }

    public Optional<Bill> getById(Long id) {
        return billRepository.findById(id);
    }
    public List<Bill> findByBillId(Long billId) {
    return billRepository.findById(billId).stream().toList();
}

public List<Bill> findByBillIdAndMonthAndYear(Long billId, Integer month, Integer year) {
    return billRepository.findByIdAndMonthAndYear(billId, month, year);
}

    public List<Bill> findByIdAndMonthAndYear(Long id, Integer month, Integer year) {
        return billRepository.findByIdAndMonthAndYear(id, month, year);
    }

    public Bill create(BillDto dto) {
        Meter meter = meterRepository.findById(dto.getMeterId())
                .orElseThrow(() -> new RuntimeException("Meter not found with ID: " + dto.getMeterId()));
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found with ID: " + dto.getCustomerId()));

        double prev = (dto.getPreviousReading() != null) ? dto.getPreviousReading() : 0.0;
        double curr = (dto.getCurrentReading() != null) ? dto.getCurrentReading() : 0.0;
        if (curr < prev) throw new RuntimeException("Current reading cannot be less than previous reading!");

        double units = curr - prev;
        double rate = (dto.getRatePerUnit() != null) ? dto.getRatePerUnit() : DEFAULT_RATE;
        double amount = units * rate;

        Bill bill = new Bill();
        bill.setMeter(meter);
        bill.setCustomer(customer);
        bill.setPreviousReading(prev);
        bill.setCurrentReading(curr);
        bill.setUnitsConsumed(units);
        bill.setRatePerUnit(rate);
        bill.setAmount(amount);
        bill.setStatus(dto.getStatus() != null ? dto.getStatus() : "UNPAID");
        bill.setMonth(dto.getMonth() != null ? dto.getMonth() : LocalDate.now().getMonthValue());
        bill.setYear(dto.getYear() != null ? dto.getYear() : LocalDate.now().getYear());
        bill.setGeneratedOn(LocalDate.now());

        return billRepository.save(bill);
    }

    public void delete(Long id) {
        billRepository.deleteById(id);
    }

    public Bill markPaid(Long id) {
        Bill bill = billRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Bill not found"));
        bill.setStatus("PAID");
        return billRepository.save(bill);
    }
}

