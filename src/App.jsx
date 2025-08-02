
import React, { useState } from "react";
import DoctorList from "./components/DoctorList";
import DoctorProfile from "./components/DoctorProfile";
import BookAppointment from "./components/BookAppointment";
import Navbar from "./components/Navbar";
import BookedList from "./components/BookedList";
import "./index.css";

function App() {
  // Example main app logic, replace with your actual booking/navigation logic
  const [page, setPage] = useState("home");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [bookedList, setBookedList] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setPage("profile");
  };

  const handleBook = (doctor) => {
    setSelectedDoctor(doctor);
    setPage("book");
  };

  const handleConfirm = (form) => {
    setBookedList([...bookedList, { doctor: selectedDoctor, ...form }]);
    setShowPopup(true);
    setPage("home");
  };

  const handleBack = () => {
    setPage("home");
    setSelectedDoctor(null);
  };

  const handleNav = (navPage) => {
    setPage(navPage);
    setSelectedDoctor(null);
  };

  return (
    <div>
      <Navbar onNavigate={handleNav} currentPage={page} />
      {showPopup && (
        <div className="popup-success">
          Appointment successfully booked!
          <button onClick={() => setShowPopup(false)}>Close</button>
        </div>
      )}
      {page === "home" && (
        <DoctorList onSelect={handleDoctorSelect} onBook={handleBook} />
      )}
      {page === "profile" && selectedDoctor && (
        <DoctorProfile doctor={selectedDoctor} onBack={handleBack} onBook={handleBook} />
      )}
      {page === "book" && selectedDoctor && (
        <BookAppointment doctor={selectedDoctor} onBack={handleBack} onConfirm={handleConfirm} />
      )}
      {page === "booked" && (
        <BookedList bookedList={bookedList} />
      )}
      {page === "about" && (
        <div className="about-page">About Healthcare Appointment Booking App</div>
      )}
      {page === "contact" && (
        <div className="contact-page">Contact: info@healthcare.com</div>
      )}
    </div>
  );
}

export default App;
