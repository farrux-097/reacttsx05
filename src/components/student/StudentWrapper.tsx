import { memo } from "react";
import  type  { StudentType } from "../type"


type StudentWrapperProps = {
  data: StudentType[];
  handleDelete: (id: number) => void;
};

const StudentWrapper = ({ data, handleDelete: handleDelete }: StudentWrapperProps) => {
  return (
    <div className=" flex  items-center gap-3 justify-center">
      {data.map((student) => (
        <div key={student.id}  className=" p-3 flex flex-col justify-between items-center  gap-2 shadow-md   rounded">
          <div>
            <p className="font-bold">{student.full_name}</p>
            <p>Age: {student.age}</p>
            <p>Address: {student.address}</p>
            <p>Group: {student.group}</p>
          </div>
          <button onClick={() => handleDelete(student.id)} className="bg-black text-white px-3 py-1 rounded-md">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default memo(StudentWrapper);
