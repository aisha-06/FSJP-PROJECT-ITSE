package com.example.electricity.service;

import com.example.electricity.model.Customer;
import com.example.electricity.dto.CustomerDto;
import com.example.electricity.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CustomerService {
    @Autowired private CustomerRepository customerRepository;

    public Customer create(CustomerDto dto) {
        Customer c = new Customer();
        c.setName(dto.getName());
        c.setEmail(dto.getEmail());
        c.setPhone(dto.getPhone());
        c.setAddress(dto.getAddress());
        return customerRepository.save(c);
    }

    public List<Customer> list() { return customerRepository.findAll(); }

    public Customer update(Long id, CustomerDto dto) {
        Customer c = customerRepository.findById(id).orElseThrow(() -> new RuntimeException("Customer not found"));
        c.setName(dto.getName());
        c.setEmail(dto.getEmail());
        c.setPhone(dto.getPhone());
        c.setAddress(dto.getAddress());
        return customerRepository.save(c);
    }

    public void delete(Long id) {
        customerRepository.deleteById(id);
    }
}
