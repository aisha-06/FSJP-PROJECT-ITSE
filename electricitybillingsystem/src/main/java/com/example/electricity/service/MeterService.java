package com.example.electricity.service;

import com.example.electricity.dto.MeterDto;
import com.example.electricity.model.Meter;
import com.example.electricity.model.Customer;
import com.example.electricity.repository.MeterRepository;
import com.example.electricity.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class MeterService {
    @Autowired private MeterRepository meterRepository;
    @Autowired private CustomerRepository customerRepository;

    private final Random random = new Random();

    public Meter create(MeterDto dto) {
        Meter m = new Meter();
        m.setMeterNumber(dto.getMeterNumber());
        // if units supplied use it otherwise random sample (or 0)
        m.setUnitsConsumed(dto.getUnitsConsumed() != null ? dto.getUnitsConsumed() : Math.round(random.nextDouble() * 5000.0) / 100.0);

        if (dto.getCustomerId() != null) {
            Optional<Customer> cc = customerRepository.findById(dto.getCustomerId());
            if (cc.isEmpty()) throw new RuntimeException("Customer id " + dto.getCustomerId() + " not found");
            m.setCustomer(cc.get());
        }

        return meterRepository.save(m);
    }

    public List<Meter> list() { return meterRepository.findAll(); }

    public Optional<Meter> getById(Long id) { return meterRepository.findById(id); }

    public void delete(Long id) { meterRepository.deleteById(id); }
}
