import React, { useState, useEffect } from "react";

export default function AddAppointmentModel({ modal, setmodel, data = null, setdata = null }) {
  const isEdit = !!data;

  // Local state for form values
  const [form, setForm] = useState({
    patientName: "",
    date: "",
    time: "",
    status: "Pending",
  });

  // Prefill form if editing
  useEffect(() => {
    if (isEdit) {
      setForm({
        patientName: data.patientName || "",
        date: data.date || "",
        time: data.time || "",
        status: data.status || "Pending",
      });
    }
  }, [data, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleClose = () => {
    setmodel(false);
    if (setdata) setdata(null);
  };

  const handleSubmit = () => {
    if (isEdit) {
      
      console.log("Edited appointment:", form);
    } else {
 
      console.log("New appointment:", form);
    }
    handleClose();
  };

  if (!modal) return null; // don't render if modal is false

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#2d2d2d] text-white rounded-lg shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">{isEdit ? "Edit Appointment" : "New Appointment"}</h2>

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

          {!isEdit && (
            <>
              <div>
                <label className="block text-sm mb-1">Date</label>
                <input
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  type="date"
                  className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Time</label>
                <input
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  type="time"
                  className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
            >
              <option>Pending</option>
              <option>Completed</option>
              <option>Cancelled</option>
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
            className="px-4 py-2 text-sm rounded bg-blue-500 hover:bg-blue-600 text-white"
          >
            {isEdit ? "Save" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
