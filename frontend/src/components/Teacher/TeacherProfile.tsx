import React from "react";
import { Teacher } from "../../types/teacher";

interface TeacherProfileProps {
  teacher: Teacher;
  onClose: () => void;
  onEdit: (id: number, updatedTeacher: Partial<Teacher>) => void;
  onDelete: (id: number) => void;
  isDark: boolean;
}

export default function TeacherProfile({
  teacher,
  onClose,
  onEdit,
  onDelete,
  isDark,
}: TeacherProfileProps) {
  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-black bg-opacity-50`}
    >
      <div
        className={`p-6 rounded-lg shadow-lg w-96 ${
          isDark ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h2 className="text-xl font-bold mb-4">Teacher Profile</h2>
        <p><strong>Name:</strong> {teacher.name}</p>
        <p><strong>Email:</strong> {teacher.email}</p>
        <p><strong>Phone:</strong> {teacher.phone}</p>
        <p><strong>Subject:</strong> {teacher.subject}</p>
        <p><strong>Class:</strong> {teacher.class}</p>
        <p><strong>Designation:</strong> {teacher.designation}</p>
        <p><strong>Gender:</strong> {teacher.gender}</p>

        <div className="flex justify-between mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-500 text-white rounded"
          >
            Close
          </button>
          <button
            onClick={() => onEdit(teacher.id, { name: teacher.name + " (Edited)" })}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(teacher.id)}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
