import React, { useState } from "react";
import type { StudentType } from "../components/type";

type StudentFormProps = {
  onAdd: (student: StudentType) => any;
};

const StudentForm: React.FC<StudentFormProps> = ({ onAdd }) => {
  const [formData, setFormData] = useState<StudentType>({
    id: 0,
    full_name: "",
    age: 0,
    address: "",
    group: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "age" || name === "id" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      id: 0,
      full_name: "",
      age: 0,
      address: "",
      group: "",
    });
  };

  return (
<form onSubmit={handleSubmit} className="mb-4 space-y-2">
          <input type="number" name="id" value={formData.id} onChange={handleChange} placeholder="ID" className="border p-2 w-full outline-none border-slate-300 shadow-md  rounded-md"  />
          <input type="text" name="full_name" placeholder="Full Name" value={formData.full_name} onChange={handleChange} className="border p-2 w-full outline-none border-slate-300 shadow-md  rounded-md"  />
          <input type="number" name="age" placeholder="Age" value={formData.age || ""} onChange={handleChange} className="border p-2 w-full outline-none border-slate-300 shadow-md  rounded-md"  />
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} className="border p-2 w-full outline-none border-slate-300 shadow-md  rounded-md"  />
          <input type="text" name="group" placeholder="Group" value={formData.group} onChange={handleChange} className="border p-2 w-full outline-none border-slate-300 shadow-md  rounded-md"  />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded"  >
            submi
          </button>
    </form>
  );
};

export default StudentForm;













  