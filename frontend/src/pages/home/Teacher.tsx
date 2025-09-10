import React, { useState } from "react";
import TeacherSection from "../../components/Teacher/TeacherSection";

export default function TeachersPage() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? "bg-gray-900 min-h-screen text-white" : "bg-gray-50 min-h-screen text-black"}>
      {/* Header */}
      <header className="flex justify-between items-center p-4 shadow">
        <h1 className="text-2xl font-bold">Teachers Management</h1>
        <button
          onClick={() => setIsDark(!isDark)}
          className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
        >
          {isDark ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      {/* Main Section */}
      <main className="p-6">
        <TeacherSection isDark={isDark} />
      </main>
    </div>
  );
}
