import React, { useState } from "react";

export default function PatientFormModal({ modal, setModal }) {
  const handleClose = () => setModal(false);

  // Prefilled form data
  const [form, setForm] = useState({
    name: "John Smith",
    id: "PT-10045",
    age: 45,
    gender: "M",
    lastVisit: "2025-04-10",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted form:", form);
    handleClose();
  };

  if (!modal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#2d2d2d] text-white rounded-lg shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4">Add Patient Details</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">ID</label>
            <input
              name="id"
              value={form.id}
              onChange={handleChange}
              type="text"
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm mb-1">Age</label>
              <input
                name="age"
                value={form.age}
                onChange={handleChange}
                type="number"
                className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm mb-1">Gender</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
              >
                <option value="M">M</option>
                <option value="F">F</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">Last Visit</label>
            <input
              name="lastVisit"
              value={form.lastVisit}
              onChange={handleChange}
              type="date"
              className="w-full bg-[#1e1e1e] border border-[#333333] text-white rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-sm rounded bg-[#3a3d42] hover:bg-[#4a4d52]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm rounded bg-blue-500 hover:bg-blue-600 text-white"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
