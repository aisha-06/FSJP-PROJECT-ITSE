import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ViewBill.css";

function ViewBill() {
  const [billId, setBillId] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [bill, setBill] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!billId) {
      setError("Please enter a Bill ID");
      return;
    }

    try {
      let url = `http://localhost:8080/api/bills/search?billId=${billId}`;
      if (month && year) url += `&month=${month}&year=${year}`;

      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setBill(Array.isArray(data) ? data[0] : data);
        setError("");
      } else {
        setBill(null);
        setError(data.error || "Bill not found");
      }
    } catch (err) {
      setError("Error fetching bill details");
      console.error(err);
    }
  };

  const handlePrint = () => window.print();

  return (
    <div className="viewbill-container">
      <div className="viewbill-card">
        <div className="header-section">
          <h1 className="page-title"> View Bill</h1>
          <button className="back-btn" onClick={() => navigate("/admin/dashboard")}>
            ← Back to Dashboard
          </button>
        </div>

        {/* Search Section */}
        <div className="search-section">
          <input
            type="number"
            placeholder="Enter Bill ID"
            value={billId}
            onChange={(e) => setBillId(e.target.value)}
          />
          <input
            type="number"
            placeholder="Month (1-12)"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
          <input
            type="number"
            placeholder="Year (e.g., 2025)"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>
            Search Bill
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {bill && (
          <div id="bill-details" className="bill-details">
            <h3>Electricity Bill Details</h3>

            {bill.customer && (
              <>
                <h5>Customer Details</h5>
                <div className="bill-info">
                  <div><strong>Name:</strong> {bill.customer.name}</div>
                  <div><strong>Email:</strong> {bill.customer.email}</div>
                  <div><strong>Phone:</strong> {bill.customer.phone}</div>
                  <div><strong>Address:</strong> {bill.customer.address}</div>
                </div>
              </>
            )}

            <hr />

            <div className="bill-info">
              <div><strong>Bill ID:</strong> {bill.id}</div>
              <div>
                <strong>Status:</strong>{" "}
                <span
                  className={`status-badge ${
                    bill.status === "PAID" ? "paid" : "unpaid"
                  }`}
                >
                  {bill.status}
                </span>
              </div>
              <div><strong>Month:</strong> {bill.month}</div>
              <div><strong>Year:</strong> {bill.year}</div>
              <div><strong>Amount:</strong> ₹{bill.amount?.toFixed(2)}</div>
              <div><strong>Units Consumed:</strong> {bill.unitsConsumed}</div>
              <div><strong>Rate per Unit:</strong> ₹{bill.ratePerUnit}</div>
              <div><strong>Generated On:</strong> {bill.generatedOn || "—"}</div>
            </div>

            {bill.meter && (
              <>
                <hr />
                <h5>Meter Details</h5>
                <div className="bill-info">
                  <div><strong>Meter ID:</strong> {bill.meter.id}</div>
                  <div><strong>Meter Number:</strong> {bill.meter.meterNumber}</div>
                </div>
              </>
            )}

            <div className="button-group">
              <button className="print-btn" onClick={handlePrint}>
                🖨️ Print Bill
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewBill;
