import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSheetData();
    const interval = setInterval(fetchSheetData, 30000); 
    return () => clearInterval(interval);
  }, []);

  const fetchSheetData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sheet-data");
      setData(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const formatPhoneNumber = (phone) => {
    let cleaned = phone.toString().replace(/\D/g, "").slice(-10);
    if (cleaned.startsWith("0")) cleaned = cleaned.substring(1);
    return cleaned.startsWith("91") ? cleaned : "91" + cleaned;
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(data.map(item => item.email).filter(Boolean));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectItem = (email) => {
    if (!email) return;
    setSelectedItems(prev => 
      prev.includes(email) 
        ? prev.filter(item => item !== email)
        : [...prev, email]
    );
    setSelectAll(false);
  };

  const openWhatsApp = (item) => {
    if (!item.phone) return;
    const formattedPhone = formatPhoneNumber(item.phone);
    const message = `Hello ${item.Name || 'there'},\n\nWe received your enquiry regarding "${item.Subject || 'your query'}".\n\nBest regards,\nDaya Consultancy Services`;
    window.open(`https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const sendEmail = (item) => {
    if (!item.email) return;
    const subject = `Regarding your enquiry - ${item.Subject || 'General Query'}`;
    const body = `Hello ${item.Name || 'there'},\n\nWe received your enquiry regarding "${item.Subject || 'your query'}".\n\nOur team will get back to you shortly.\n\nBest regards,\nDaya Consultancy Services`;
    
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(item.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      "_blank"
    );
  };

  const sendMassEmail = () => {
    if (selectedItems.length === 0) return;
    
    const emails = selectedItems.join(',');
    const subject = "Thank you for contacting Daya Consultancy Services";
    const body = `Dear Applicant,\n\nThank you for reaching out to us. We have received your enquiry and our team will review it shortly.\n\nWe appreciate your interest in our services.\n\nBest regards,\nDaya Consultancy Services`;
    
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emails)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      "_blank"
    );
  };

  const downloadResume = (url) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = "resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return <div className="container"><p className="loading-text">Loading your data...</p></div>;
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">Google Sheet Data</h1>
        <span className="record-badge">{data.length} Records</span>
      </div>

      {selectedItems.length > 0 && (
        <div className="mass-email-bar">
          <span className="selected-count">
            {selectedItems.length} selected
          </span>
          <button className="mass-email-btn" onClick={sendMassEmail}>
            Send Mass Email
          </button>
          <button 
            className="clear-btn" 
            onClick={() => {
              setSelectedItems([]);
              setSelectAll(false);
            }}
            title="Clear selection"
          >
            ✕
          </button>
        </div>
      )}

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: "50px" }}>
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={handleSelectAll}
                  className="checkbox"
                />
              </th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Subject</th>
              <th>Resume</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="checkbox"
                    checked={item.email ? selectedItems.includes(item.email) : false}
                    onChange={() => handleSelectItem(item.email)}
                    className="checkbox"
                    disabled={!item.email}
                  />
                </td>
                <td><span style={{ fontWeight: 500 }}>{item.Name || '-'}</span></td>
                <td>
                  {item.email ? (
                    <span onClick={() => sendEmail(item)} className="email-link">
                      {item.email}
                    </span>
                  ) : '-'}
                </td>
                <td>
                  {item.phone ? (
                    <span onClick={() => openWhatsApp(item)} className="whatsapp-link">
                      {item.phone}
                    </span>
                  ) : '-'}
                </td>
                <td>{item.Subject || '-'}</td>
                <td>
                  {item.resume ? (
                    <div className="resume-actions">
                      <a href={item.resume} target="_blank" rel="noopener noreferrer" className="view-link">
                        View
                      </a>
                      <button onClick={() => downloadResume(item.resume)} className="download-btn">
                        Download
                      </button>
                    </div>
                  ) : '-'}
                </td>
                <td>{item.date || '-'}</td>
                <td>{item.time || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;