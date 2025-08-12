import { memo, useState } from "react";
import StudentForm from "../components/StudentForm";
import type { StudentType } from "./type";
import StudentWrapper from "../components/student/StudentWrapper";

const Student = () => {
  const [students, setStudents] = useState<StudentType[]>([]);

  const addStudent = (newStudent: StudentType) => {
    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id: number) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div className="container">
      <div className="p-4 max-w-xl mt-[40px] mx-auto border border-slate-300 shadow-md rounded-md">
        <h2 className="text-xl text-center font-bold mb-4">CRD</h2>
        <StudentForm onAdd={addStudent} />
      </div>
      <div className="w-full flex mt-[20px]">
        <div className="w-[350px] flex gap-4">
          <StudentWrapper data={students} handleDelete={deleteStudent} />
        </div>
      </div>
    </div>
  );
};

export default memo(Student);


