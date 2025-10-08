import React, { useState } from "react";

export default function ApproveAppointmentModel({ modal, setModal }) {
  
  const [form, setForm] = useState({
    patientName: "", 
   
    date: "", 
    time: "",
    status: "Pending", 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleClose = () => {
    setModal(false); 
  };

  const handleSubmit = () => {

    console.log("Approved patient:", form);
    handleClose(); 
  };

  if (!modal) return null; 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#2d2d2d] text-white rounded-lg shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Approve New Patient</h2>

        <form className="space-y-4">
         
          <div>
            <label className="block text-sm mb-1">Patient Name</label>
            <input
              name="patientName"
              value={form.patientName}
              onChange={handleChange}
              type="text"
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
              placeholder="Enter patient name"
            />
          </div>


          {/* Date Field */}
          <div>
            <label className="block text-sm mb-1">Appointment Date</label>
            <input
              name="date"
              value={form.date}
              onChange={handleChange}
              type="date"
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Time Field */}
          <div>
            <label className="block text-sm mb-1">Appointment Time</label>
            <input
              name="time"
              value={form.time}
              onChange={handleChange}
              type="time"
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
            />
          </div>

          {/* Status Field (Select) */}
          <div>
            <label className="block text-sm mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
            >
              <option value="Pending">Pending</option>
            
            </select>
          </div>
        </form>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm rounded bg-[#3a3d42] hover:bg-[#4a4d52]"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm rounded bg-green-500 hover:bg-green-600 text-white"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
}
