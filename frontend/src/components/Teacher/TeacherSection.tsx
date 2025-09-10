import React, { useState } from "react";
import TeacherForm from "./TeacherForm";
import TeacherList from "./TeacherList";
import TeacherProfile from "./TeacherProfile";
import ImportExportButtons from "./ImportExportButtom";
import { teacher } from "../../types/teacher";

interface TeachersSectionProps {
  isDark: boolean;
}

export default function TeachersSection({ isDark }: TeachersSectionProps) {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [filters, setFilters] = useState({ search: "", designation: "", gender: "" });

  const handleAddTeacher = (teacher: Omit<Teacher, "id">) => {
    setTeachers((prev) => [...prev, { ...teacher, id: Date.now() }]);
  };

  const handleEditTeacher = (id: number, updatedTeacher: Partial<Teacher>) => {
    setTeachers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTeacher } : t))
    );
  };

  const handleDeleteTeacher = (id: number) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
    setSelectedTeacher(null);
  };

  return (
    <div className={`p-6 ${isDark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Teachers Management</h2>
        <ImportExportButtons teachers={teachers} setTeachers={setTeachers} />
      </div>

      <TeacherForm onAddTeacher={handleAddTeacher} isDark={isDark} />

      <TeacherList
        teachers={teachers}
        viewMode={viewMode}
        setViewMode={setViewMode}
        setSelectedTeacher={setSelectedTeacher}
        filters={filters}
        setFilters={setFilters}
        isDark={isDark}
      />

      {selectedTeacher && (
        <TeacherProfile
          teacher={selectedTeacher}
          onClose={() => setSelectedTeacher(null)}
          onEdit={handleEditTeacher}
          onDelete={handleDeleteTeacher}
          isDark={isDark}
        />
      )}
    </div>
  );
}
