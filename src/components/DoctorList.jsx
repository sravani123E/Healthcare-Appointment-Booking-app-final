import React, { useState, useEffect } from "react";

const DoctorList = ({ onSelectDoctor }) => {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/src/data/doctors.json")
      .then((res) => res.json())
      .then(setDoctors);
  }, []);

  const filtered = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-center">Find a Doctor</h1>
      <input
        className="w-full p-2 mb-6 border rounded focus:outline-none focus:ring"
        type="text"
        placeholder="Search by name or specialization..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-lg shadow p-4 flex items-center gap-4 cursor-pointer hover:bg-blue-50 transition"
            onClick={() => onSelectDoctor(doc)}
          >
            <img
              src={doc.profileImage}
              alt={doc.name}
              className="w-20 h-20 rounded-full object-cover border"
            />
            <div>
              <div className="font-semibold text-lg">{doc.name}</div>
              <div className="text-gray-500">{doc.specialization}</div>
              <div className={
                doc.available ? "text-green-600" : "text-red-500"
              }>
                {doc.available ? "Available" : "Unavailable"}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-2 text-center text-gray-400">No doctors found.</div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
