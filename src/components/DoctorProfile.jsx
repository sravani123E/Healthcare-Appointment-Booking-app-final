import React from "react";

const DoctorProfile = ({ doctor, onBack, onBook }) => {
  if (!doctor) return null;
  return (
    <div className="max-w-xl mx-auto p-4">
      <button className="mb-4 text-blue-600 hover:underline" onClick={onBack}>&larr; Back to list</button>
      <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
        <img
          src={doctor.profileImage}
          alt={doctor.name}
          className="w-32 h-32 rounded-full object-cover border mb-4"
        />
        <h2 className="text-2xl font-bold mb-2">{doctor.name}</h2>
        <div className="text-gray-500 mb-2">{doctor.specialization}</div>
        <div className={doctor.available ? "text-green-600" : "text-red-500"}>
          {doctor.available ? "Available" : "Unavailable"}
        </div>
        <p className="mt-4 text-center text-gray-700">{doctor.bio}</p>
        {doctor.available && (
          <button
            className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            onClick={onBook}
          >
            Book Appointment
          </button>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
