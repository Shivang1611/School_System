import React, { useState } from "react";
import { Teacher } from "../../types/teacher";

interface TeacherFormProps {
  onAddTeacher: (teacher: Omit<Teacher, "id">) => void;
  isDark: boolean;
}

export default function TeacherForm({ onAddTeacher, isDark }: TeacherFormProps) {
  const [teacher, setTeacher] = useState<Omit<Teacher, "id">>({
    name: "",
    email: "",
    subject: "",
    designation: "",
    gender: "",
    password: "",
    phone: "",
    class: "",
  });

  const handleChange = (field: keyof Omit<Teacher, "id">, value: string) => {
    setTeacher((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacher.name || !teacher.email || !teacher.password) {
      alert("Name, Email, and Password are required!");
      return;
    }
    onAddTeacher(teacher);
    setTeacher({
      name: "",
      email: "",
      subject: "",
      designation: "",
      gender: "",
      password: "",
      phone: "",
      class: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <input
        type="text"
        value={teacher.name}
        onChange={(e) => handleChange("name", e.target.value)}
        placeholder="Full Name *"
        className={`p-2 rounded border ${isDark ? "bg-gray-700 text-white" : "bg-white"}`}
      />
      <input
        type="email"
        value={teacher.email}
        onChange={(e) => handleChange("email", e.target.value)}
        placeholder="Email *"
        className={`p-2 rounded border ${isDark ? "bg-gray-700 text-white" : "bg-white"}`}
      />
      <input
        type="password"
        value={teacher.password}
        onChange={(e) => handleChange("password", e.target.value)}
        placeholder="Password *"
        className={`p-2 rounded border ${isDark ? "bg-gray-700 text-white" : "bg-white"}`}
      />
      <input
        type="tel"
        value={teacher.phone}
        onChange={(e) => handleChange("phone", e.target.value)}
        placeholder="Phone Number"
        className={`p-2 rounded border ${isDark ? "bg-gray-700 text-white" : "bg-white"}`}
      />
      <input
        type="text"
        value={teacher.subject}
        onChange={(e) => handleChange("subject", e.target.value)}
        placeholder="Subject"
        className={`p-2 rounded border ${isDark ? "bg-gray-700 text-white" : "bg-white"}`}
      />
      <input
        type="text"
        value={teacher.class}
        onChange={(e) => handleChange("class", e.target.value)}
        placeholder="Class (e.g., 10-A)"
        className={`p-2 rounded border ${isDark ? "bg-gray-700 text-white" : "bg-white"}`}
      />
      <select value={teacher.designation} onChange={(e) => handleChange("designation", e.target.value)} className="p-2 rounded border">
        <option value="">Select designation</option>
        <option value="Teacher">Teacher</option>
        <option value="Senior Teacher">Senior Teacher</option>
        <option value="Head of Department">Head of Department</option>
      </select>
      <select value={teacher.gender} onChange={(e) => handleChange("gender", e.target.value)} className="p-2 rounded border">
        <option value="">Select gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>
      <button
        type="submit"
        
        className="md:col-span-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg hover:shadow-lg"
      >
        Add Teacher
      </button>
    </form>
  );
}
