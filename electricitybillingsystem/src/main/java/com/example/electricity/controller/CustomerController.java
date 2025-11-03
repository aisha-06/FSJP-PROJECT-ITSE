package com.example.electricity.controller;

import com.example.electricity.dto.CustomerDto;
import com.example.electricity.model.Customer;
import com.example.electricity.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/customers")
public class CustomerController {
    @Autowired private CustomerService customerService;

    @GetMapping
    public ResponseEntity<?> list() {
        List<Customer> list = customerService.list();
        List<CustomerDto> dtos = list.stream().map(c -> {
            CustomerDto d = new CustomerDto();
            d.setId(c.getId()); d.setName(c.getName()); d.setEmail(c.getEmail());
            d.setPhone(c.getPhone()); d.setAddress(c.getAddress());
            return d;
        }).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody CustomerDto dto) {
        try {
            Customer created = customerService.create(dto);
            dto.setId(created.getId());
            return ResponseEntity.status(HttpStatus.CREATED).body(dto);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody CustomerDto dto) {
        try {
            Customer updated = customerService.update(id, dto);
            dto.setId(updated.getId());
            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        try {
            customerService.delete(id);
            return ResponseEntity.ok(Map.of("message", "Customer deleted"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", e.getMessage()));
        }
    }
}
