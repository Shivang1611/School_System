import React from "react";
import  Teacher  from "../../types/teacher";

interface TeacherListProps {
  teachers: Teacher[];
  viewMode: "grid" | "table";
  setViewMode: (mode: "grid" | "table") => void;
  setSelectedTeacher: (teacher: Teacher) => void;
  filters: { search: string; designation: string; gender: string };
  setFilters: (filters: { search: string; designation: string; gender: string }) => void;
  isDark: boolean;
}

export default function TeacherList({
  teachers,
  viewMode,
  setViewMode,
  setSelectedTeacher,
  filters,
  setFilters,
  isDark,
}: TeacherListProps) {
  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      teacher.email.toLowerCase().includes(filters.search.toLowerCase());
    const matchesDesignation =
      !filters.designation || teacher.designation === filters.designation;
    const matchesGender = !filters.gender || teacher.gender === filters.gender;
    return matchesSearch && matchesDesignation && matchesGender;
  });

  return (
    <div>
      {/* Filter controls */}
      <div className="flex flex-wrap gap-4 mb-4">
        <input
          type="text"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          placeholder="Search by name/email"
          className={`p-2 rounded border ${isDark ? "bg-gray-700 text-white" : "bg-white"}`}
        />
        <select
          value={filters.designation}
          onChange={(e) => setFilters({ ...filters, designation: e.target.value })}
          className="p-2 rounded border"
        >
          <option value="">All Designations</option>
          <option value="Teacher">Teacher</option>
          <option value="Senior Teacher">Senior Teacher</option>
          <option value="Head of Department">Head of Department</option>
        </select>
        <select
          value={filters.gender}
          onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
          className="p-2 rounded border"
        >
          <option value="">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <button
          onClick={() => setViewMode(viewMode === "grid" ? "table" : "grid")}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Switch to {viewMode === "grid" ? "Table" : "Grid"}
        </button>
      </div>

      {/* Teachers display */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              onClick={() => setSelectedTeacher(teacher)}
              className={`p-4 rounded-lg shadow cursor-pointer ${
                isDark ? "bg-gray-800 hover:bg-gray-700" : "bg-white hover:bg-gray-100"
              }`}
            >
              <h3 className="font-semibold">{teacher.name}</h3>
              <p className="text-sm">{teacher.email}</p>
              <p className="text-sm">{teacher.subject}</p>
            </div>
          ))}
        </div>
      ) : (
        <table className="w-full border mt-4">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Subject</th>
              <th className="p-2">Designation</th>
            </tr>
          </thead>
          <tbody>
            {filteredTeachers.map((teacher) => (
              <tr
                key={teacher.id}
                onClick={() => setSelectedTeacher(teacher)}
                className="cursor-pointer hover:bg-gray-100"
              >
                <td className="p-2">{teacher.name}</td>
                <td className="p-2">{teacher.email}</td>
                <td className="p-2">{teacher.subject}</td>
                <td className="p-2">{teacher.designation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
