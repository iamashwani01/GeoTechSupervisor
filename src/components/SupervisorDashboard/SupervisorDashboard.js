import React, { useState } from 'react';
import './SupervisorDashboard.css';

const SupervisorDashboard = () => {
  // Form state
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    projectName: '',
    location: '',
    boreholeDepth: '',
    numberOfBoreholes: '',
    vendorUsed: '',
    supervisorNotes: '',
    dailyExpenses: '',
    pdfFile: null,
    imageFile: null,
  });

  // Profile state
  const [profile, setProfile] = useState({
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+91 9876543210"
  });
  const [editMode, setEditMode] = useState(false);

  // Generate last 3 dates
  const getLastNDates = (n) => {
    const dates = [];
    for (let i = 0; i < n; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }
    return dates.reverse(); // oldest first
  };

  const last3Dates = getLastNDates(3);

  // Initialize reports with placeholders
  const initialReports = last3Dates.map(date => ({
    date,
    boreholes: 0,
    boreholeDepth: 0,
    expense: 0,
    projectName: '',
    location: '',
    vendor: '',
    notes: '',
    pdfFile: null,
    imageFile: null,
    submitted: false
  }));

  const [reports, setReports] = useState(initialReports);

  // Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Find report index
    const reportIndex = reports.findIndex(r => r.date === formData.date);
    if (reportIndex === -1) {
      alert("Invalid date selected.");
      return;
    }

    if (reports[reportIndex].submitted) {
      alert("Report for this date has already been submitted!");
      return;
    }

    const updatedReports = [...reports];
    updatedReports[reportIndex] = {
      ...updatedReports[reportIndex],
      projectName: formData.projectName,
      location: formData.location,
      boreholeDepth: parseInt(formData.boreholeDepth) || 0,
      boreholes: parseInt(formData.numberOfBoreholes) || 0,
      vendor: formData.vendorUsed,
      notes: formData.supervisorNotes,
      expense: parseFloat(formData.dailyExpenses) || 0,
      pdfFile: formData.pdfFile,
      imageFile: formData.imageFile,
      submitted: true
    };

    setReports(updatedReports);
    alert("Report submitted successfully!");

    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      projectName: '',
      location: '',
      boreholeDepth: '',
      numberOfBoreholes: '',
      vendorUsed: '',
      supervisorNotes: '',
      dailyExpenses: '',
      pdfFile: null,
      imageFile: null
    });
  };

  const handleProfileSave = () => {
    setEditMode(false);
    alert("Profile updated successfully!");
  };

  const getCurrentDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  // Totals only for submitted reports
  const totalBoreholes = reports.reduce((sum, r) => r.submitted ? sum + r.boreholes : sum, 0);
  const totalDepth = reports.reduce((sum, r) => r.submitted ? sum + r.boreholeDepth : sum, 0);
  const totalExpense = reports.reduce((sum, r) => r.submitted ? sum + r.expense : sum, 0);

  return (
    <div className="supervisor-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Supervisor Dashboard</h1>
          <div className="header-info">
            <p className="supervisor-name">Welcome, {profile.name}</p>
            <p className="current-date">{getCurrentDate()}</p>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        {/* Profile Section */}
        <section className="profile-section">
          <h2>My Profile</h2>
          {!editMode ? (
            <div className="profile-info">
              <p><strong>Name:</strong> {profile.name}</p>
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Phone:</strong> {profile.phone}</p>
              <button className="edit-button" onClick={() => setEditMode(true)}>Edit Profile</button>
            </div>
          ) : (
            <div className="profile-edit-form">
              <label>Name</label>
              <input type="text" name="name" value={profile.name} onChange={handleProfileChange} />

              <label>Email</label>
              <input type="email" name="email" value={profile.email} onChange={handleProfileChange} />

              <label>Phone</label>
              <input type="text" name="phone" value={profile.phone} onChange={handleProfileChange} />

              <button className="save-button" onClick={handleProfileSave}>Save</button>
              <button className="cancel-button" onClick={() => setEditMode(false)}>Cancel</button>
            </div>
          )}
        </section>

        {/* Daily Report Form */}
        <section className="form-section">
          <h2>Daily Report Form</h2>
          <form onSubmit={handleSubmit} className="daily-report-form">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
              min={last3Dates[0]}
              max={last3Dates[2]}
            />

            <label>Project Name</label>
            <input type="text" name="projectName" value={formData.projectName} onChange={handleInputChange} required />

            <label>Location</label>
            <input type="text" name="location" value={formData.location} onChange={handleInputChange} required />

            <label>Borehole Depth (m)</label>
            <input type="number" name="boreholeDepth" value={formData.boreholeDepth} onChange={handleInputChange} required />

            <label>Number of Boreholes</label>
            <input type="number" name="numberOfBoreholes" value={formData.numberOfBoreholes} onChange={handleInputChange} required />

            <label>Vendor Used</label>
            <input type="text" name="vendorUsed" value={formData.vendorUsed} onChange={handleInputChange} required />

            <label>Supervisor Notes</label>
            <textarea name="supervisorNotes" value={formData.supervisorNotes} onChange={handleInputChange}></textarea>

            <label>Daily Expenses (₹)</label>
            <input type="number" name="dailyExpenses" value={formData.dailyExpenses} onChange={handleInputChange} required />

            <label>Upload PDF Report</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFormData(prev => ({ ...prev, pdfFile: e.target.files[0] }))}
            />

            <label>Upload Image (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData(prev => ({ ...prev, imageFile: e.target.files[0] }))}
            />

            <button type="submit" className="submit-button">Submit Report</button>
          </form>
        </section>

        {/* Reports Section */}
        <section className="reports-section">
          <h2>Last 3 Days Reports</h2>
          <div className="reports-grid">
            {reports.map((report, idx) => (
              <div key={idx} className="report-card">
                <h3>{new Date(report.date).toLocaleDateString('en-GB')}</h3>
                {report.submitted ? (
                  <>
                    <p><strong>Boreholes Drilled:</strong> {report.boreholes}</p>
                    <p><strong>Total Depth Drilled:</strong> {report.boreholeDepth} m</p>
                    <p><strong>Expenses:</strong> ₹{report.expense.toLocaleString('en-IN')}</p>
                  </>
                ) : (
                  <p style={{ color: '#999', fontStyle: 'italic' }}>No report submitted</p>
                )}
              </div>
            ))}
          </div>

          {/* Totals for submitted reports */}
          <section className="expense-section">
            <h2>Summary</h2>
            <p><strong>Total Boreholes:</strong> {totalBoreholes}</p>
            <p><strong>Total Depth:</strong> {totalDepth} m</p>
            <p><strong>Total Expenses:</strong> ₹{totalExpense.toLocaleString('en-IN')}</p>
          </section>
        </section>
      </div>
    </div>
  );
};

export default SupervisorDashboard;
