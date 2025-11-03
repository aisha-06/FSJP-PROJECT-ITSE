import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import "./AdminDashboard.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen,faTrash,faUser,faFileInvoice,faEye,faBarcode,faBolt} from "@fortawesome/free-solid-svg-icons";

const API_BASE = 'http://localhost:8080/api';

export default function AdminDashboard() {
  const [tab, setTab] = useState('customers');
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("isAdmin") !== "true") {
      window.location.href = "/admin/login";
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("isAdmin");
    window.location.href = "/admin/login";
  };

  // ✅ Helper: universal safeFetch that handles text/JSON properly
  async function safeFetch(url, options = {}) {
    const res = await fetch(url, options);
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      if (!res.ok) throw new Error(data.message || data.error || text);
      return data;
    } catch {
      if (!res.ok) throw new Error(text);
      return text ? { message: text } : {};
    }
  }

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo"><FontAwesomeIcon icon={faBolt} />  Electricity </h2>
        <nav>
          <button className={`nav-btn ${tab === 'customers' ? 'active' : ''}`} onClick={() => setTab('customers')}><FontAwesomeIcon icon={faUser} />  Customers</button>
          <button className={`nav-btn ${tab === 'meters' ? 'active' : ''}`} onClick={() => setTab('meters')}><FontAwesomeIcon icon={faBarcode} />  Meters</button>
          <button className={`nav-btn ${tab === 'bills' ? 'active' : ''}`} onClick={() => setTab('bills')}><FontAwesomeIcon icon={faFileInvoice} />  Bills</button>
          <button className={`nav-btn ${tab === 'viewBill' ? 'active' : ''}`} onClick={() => { setTab('viewBill'); navigate('/bills/view'); }}><FontAwesomeIcon icon={faEye} />  View Bill</button>
        </nav>
        <button className="logout-btn" onClick={logout}>Logout</button>
        <footer className="mt-4 text-sm text-gray-300">Backend: {API_BASE}</footer>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {tab === 'customers' && <Customers />}
        {tab === 'meters' && <Meters />}
        {tab === 'bills' && <Bills />}
      </main>
    </div>
  );

  /* ---------------- Sidebar Input Component -------------- */
  function Input({ label, name, value, onChange, required = false }) {
    return (
      <div>
        <label className="block text-sm text-gray-700">{label}</label>
        <input
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="w-full p-2 border rounded"
        />
      </div>
    );
  }

  /* ---------------- CUSTOMERS ---------------- */
  function Customers() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    async function fetchAll() {
      setLoading(true);
      try {
        setItems(await safeFetch(`${API_BASE}/customers`));
      } catch (e) {
        alert('Failed to fetch customers: ' + e.message);
      } finally { setLoading(false); }
    }

    function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

    async function onSubmit(e) {
      e.preventDefault();
      try {
        const url = editingId ? `${API_BASE}/customers/${editingId}` : `${API_BASE}/customers`;
        const method = editingId ? 'PUT' : 'POST';
        await safeFetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        });
        fetchAll();
        setForm({ name: '', email: '', phone: '', address: '' });
        setEditingId(null);
      } catch (err) { alert('Save failed: ' + err.message); }
    }

    async function onEdit(c) { setForm(c); setEditingId(c.id); }

    async function onDelete(id) {
      try {
        await safeFetch(`${API_BASE}/customers/${id}`, { method: 'DELETE' });
        fetchAll();
      } catch (err) {
        alert('Delete failed: ' + err.message);
      }
    }

    return (
      <div>
        <h2 className="page-title">Customers</h2>
        <div className="dashboard-container">
          <div className="dashboard-card">
            <h3> Add Customer</h3>
            <form onSubmit={onSubmit} className="customer-form">
              <Input name="name" label="Name" value={form.name} onChange={onChange} required  className="name-input" />
              <Input name="email" label="Email" value={form.email} onChange={onChange} required  className="email-input" />
              <Input name="phone" label="Phone" value={form.phone} onChange={onChange}  className="phone-input" />
              <Input name="address" label="Address" value={form.address} onChange={onChange}  className="address-input" />
              <div className="form-buttons">
                <button type="button" onClick={() => { setForm({ name: '', email: '', phone: '', address: '' }); setEditingId(null); }} className="clear-btn">Clear</button>
                <button className="create-btn">{editingId ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>

          <div className="details-card">
            <h3>All Customer </h3>
            {loading ? <p>Loading...</p> : (
              <table className="customer-table">
                <thead>
                  <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {items.map(c => (
                    <tr key={c.id}>
                      <td>{c.id}</td>
                      <td>{c.name}</td>
                      <td>{c.email}</td>
                      <td>{c.phone}</td>
                      <td>
                        <button className="edit-btn" onClick={() => onEdit(c)}><FontAwesomeIcon icon={faPen} /></button>
                        <button className="delete-btn" onClick={() => onDelete(c.id)}><FontAwesomeIcon icon={faTrash} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- METERS ---------------- */
  function Meters() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ meterNumber: '', customerId: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    async function fetchAll() {
      setLoading(true);
      try {
        setItems(await safeFetch(`${API_BASE}/meters`));
      } catch (e) { alert(e.message); }
      finally { setLoading(false); }
    }

    function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

    async function onSubmit(e) {
      e.preventDefault();
      try {
        await safeFetch(`${API_BASE}/meters`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ meterNumber: form.meterNumber, customerId: Number(form.customerId) })
        });
        setForm({ meterNumber: '', customerId: '' });
        fetchAll();
      } catch (err) { alert(err.message); }
    }

    async function onDelete(id) {
      try {
        await safeFetch(`${API_BASE}/meters/${id}`, { method: 'DELETE' });
        fetchAll();
      } catch (err) {
        alert('Delete failed: ' + err.message);
      }
    }

    return (
      <div>
        <h2 className="page-title">Meters</h2>
        <div className="dashboard-container">
          <div className="dashboard-card">
            <h3>Add Meter</h3>
            <form onSubmit={onSubmit} className="customer-form">
              <Input name="meterNumber" label="Meter Number" value={form.meterNumber} onChange={onChange} required />
              <Input name="customerId" label="Customer ID" value={form.customerId} onChange={onChange} required />
              
              <div className="form-buttons mt-4">
                <button type="button" onClick={() => { setForm({ meterNumber: '', customerId: '' }); }} className="clear-btn">Clear</button>
                <button className="create-btn">Create</button>
              </div>
            </form>
            
          </div>
          <div className="details-card">
            <h3>Meter List</h3>
            {loading ? <p>Loading...</p> : (
              <table className="customer-table">
                <thead><tr><th>ID</th><th>Meter</th><th>Customer</th><th>Actions</th></tr></thead>
                <tbody>
                  {items.map(m => (
                    <tr key={m.id}>
                      <td>{m.id}</td>
                      <td>{m.meterNumber}</td>
                      <td>{m.customer?.id || m.customerId}</td>
                      <td><button className="delete-btn" onClick={() => onDelete(m.id)}><FontAwesomeIcon icon={faTrash} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- BILLS ---------------- */
  function Bills() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ amount: '', status: 'UNPAID', customerId: '', meterId: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => { fetchAll(); }, []);

    async function fetchAll() {
      setLoading(true);
      try {
        setItems(await safeFetch(`${API_BASE}/bills`));
      } catch (e) { alert(e.message); }
      finally { setLoading(false); }
    }

    function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

    async function onSubmit(e) {
      e.preventDefault();
      try {
       await safeFetch(`${API_BASE}/bills`, {
       method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
      previousReading: Number(form.previousReading),
      currentReading: Number(form.currentReading),
      ratePerUnit: 5.0, // you can make this configurable
      status: form.status,
     customerId: Number(form.customerId),
      meterId: Number(form.meterId),
      month: Number(form.month),
      year: Number(form.year)
  })
});

        setForm({ amount: '', status: 'UNPAID', customerId: '', meterId: '' });
        fetchAll();
      } catch (err) { alert(err.message); }
    }

    async function onPay(id) {
      try {
        await safeFetch(`${API_BASE}/bills/${id}/pay`, { method: 'PUT' });
        fetchAll();
      } catch (err) {
        alert('Pay failed: ' + err.message);
      }
    }

    async function onDelete(id) {
      try {
        await safeFetch(`${API_BASE}/bills/${id}`, { method: 'DELETE' });
        fetchAll();
      } catch (err) {
        alert('Delete failed: ' + err.message);
      }
    }

    return (
      <div>
        <h2 className="page-title">Bills</h2>
        <div className="dashboard-container">
          <div className="dashboard-card">
            <h3>Create Bill</h3>
          <form onSubmit={onSubmit} className="customer-form-bill">
  <div>
    <Input name="previousReading" label="Previous Reading" value={form.previousReading} onChange={onChange} required />
  </div>

  <div>
    <Input name="currentReading" label="Current Reading" value={form.currentReading} onChange={onChange} required />
  </div>

  <div>
    <label>Status</label>
    <select
      name="status"
      value={form.status}
      onChange={onChange}
      className="w-full p-2 border rounded"
    >
      <option value="UNPAID">UNPAID</option>
      <option value="PAID">PAID</option>
    </select>
  </div>

  <div>
    <Input name="customerId" label="Customer ID" value={form.customerId} onChange={onChange} required />
  </div>

  <div>
    <Input name="meterId" label="Meter ID" value={form.meterId} onChange={onChange} required />
  </div>

  <div>
    <Input name="month" label="Month (1-12)" value={form.month} onChange={onChange} />
  </div>

  <div className="me-5">
    <Input name="year" label="Year" value={form.year} onChange={onChange} />
  </div>
  <div className="form-buttons-bill mt-4">
  
  <button
    type="button"
    onClick={() => {
      setForm({
        previousReading: '',
        currentReading: '',
        status: 'UNPAID',
        customerId: '',
        meterId: '',
        month: '',
        year: '',
      });
    }}
    className="clear-btn"
  >
    Clear
  </button>
    <button className="create-btn ">Create</button>
</div>
</form>



          </div>

          <div className="details-card">
            <h3>Bill Records</h3>
            {loading ? <p>Loading...</p> : (
              <table className="customer-table">
                <thead><tr><th>ID</th><th>Amount</th><th>Status</th><th>Customer</th><th>Meter</th><th>Actions</th></tr></thead>
                <tbody>
                  {items.map(b => (
                    <tr key={b.id}>
                      <td>{b.id}</td>
                      <td>{b.amount}</td>
                      <td>{b.status}</td>
                      <td>{b.customer?.id || b.customerId}</td>
                      <td>{b.meter?.id || b.meterId}</td>
                      <td>
                        {b.status !== 'PAID' && <button className="edit-btn" onClick={() => onPay(b.id)}>Pay</button>}
                        <button className="delete-btn" onClick={() => onDelete(b.id)}><FontAwesomeIcon icon={faTrash} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
  }
}
