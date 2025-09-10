import React from "react";
import { Teacher } from "../../types/teacher";

interface ImportExportProps {
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
}

export default function ImportExportButtons({ teachers, setTeachers }: ImportExportProps) {
  const handleExportCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Name,Email,Subject,Designation,Gender,Phone,Class"]
        .concat(
          teachers.map(
            (t) =>
              `${t.name},${t.email},${t.subject},${t.designation},${t.gender},${t.phone},${t.class}`
          )
        )
        .join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "teachers.csv";
    link.click();
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text.split("\n").slice(1);
      const importedTeachers: Teacher[] = rows
        .map((row, idx) => {
          const [name, email, subject, designation, gender, phone, className] =
            row.split(",");
          if (!name || !email) return null;
          return {
            id: Date.now() + idx,
            name,
            email,
            subject,
            designation,
            gender,
            phone,
            class: className,
            password: "default123",
          };
        })
        .filter((t): t is Teacher => t !== null);
      setTeachers((prev) => [...prev, ...importedTeachers]);
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleExportCSV}
        className="px-4 py-2 bg-green-600 text-white rounded"
      >
        Export CSV
      </button>
      <label className="px-4 py-2 bg-blue-600 text-white rounded cursor-pointer">
        Import CSV
        <input type="file" accept=".csv" onChange={handleImportCSV} hidden />
      </label>
    </div>
  );
}
