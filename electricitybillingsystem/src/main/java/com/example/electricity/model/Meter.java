package com.example.electricity.model;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "meters")
public class Meter implements Serializable {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "meter_number", unique = true, nullable = false)
    private String meterNumber;

    @Column(name = "units_consumed")
    private Double unitsConsumed;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", foreignKey = @ForeignKey(name = "fk_meter_customer"))
    private Customer customer;

    public Meter() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getMeterNumber() { return meterNumber; }
    public void setMeterNumber(String meterNumber) { this.meterNumber = meterNumber; }

    public Double getUnitsConsumed() { return unitsConsumed; }
    public void setUnitsConsumed(Double unitsConsumed) { this.unitsConsumed = unitsConsumed; }

    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
}
