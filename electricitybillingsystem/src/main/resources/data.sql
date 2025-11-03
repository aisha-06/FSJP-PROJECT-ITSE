INSERT INTO customers (id, name, email, phone, address) VALUES (1, 'Asim Ansari', 'asim@example.com', '9999999999', 'Mumbai, India');
INSERT INTO meters (id, meter_number, customer_id) VALUES (1, 'MTR-1001', 1);

-- a sample bill for reference
INSERT INTO bills (id, meter_id, month, year, previous_reading, current_reading, units_consumed, rate_per_unit, amount, status, generated_on)
VALUES (1, 1, 9, 2025, 1000, 1200, 200, 5.0, 1000.0, 'UNPAID', '2025-09-30');
