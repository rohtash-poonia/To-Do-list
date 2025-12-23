"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";

const ToDo = () => {
  const [todo, setTodo] = useState({ name: "" });
  const [data, setData] = useState([]);
  

  const handleSubmit = (e) => {
    e.preventDefault();
    setData((item) => {
      return [...item, todo];
    });
    setTodo({ name: "" });
    // toast.success("Submitted Successfully");
  };

  const editData = (index) => {
    setTodo({ name: data[index].name });
  };

  const deleteData = (index) => {
     const updatedData = [
      ...data.slice(0, index),
      ...data.slice(index + 1),
    ];
    setData(updatedData);
    setTodo({ name: "" });
  };
  return (
    <div className="my-[100px]">
      <div className=" flex flex-col gap-4  border-red-400 rounded-md border-4 w-[400px] p-2 mx-auto justify-center items-center">
        <h1 className="text-[20px] text-red-400 font-bold">TO DO List </h1>
        <form
          onSubmit={handleSubmit}
          className="flex justify-center items-center gap-5"
        >
          <input
            onChange={(e) => {
              setTodo({ ...todo, name: e.target.value });
            }}
            value={todo.name}
            className="bg-orange-300 rounded-md outline-none p-4 text-white font-semibold"
            type="text"
          />
          <button className="text-white cursor-pointer h-10 w-[70px] rounded-lg bg-red-500 font-semibold">
            Submit
          </button>
        </form>
        {data && (
          <div className="m-3 text-black w-[400px] p-4 mx-auto border-gray-300 rounded">
            {/* <div className="flex items-center justify-between">
              <h3 className="text-lg text-black font-semibold mb-2">
                Submitted Data:
              </h3>
              <button
                className="text-white h-7 w-[90px] rounded-lg bg-black cursor-pointer font-semibold"
              >
                Clear All
              </button>
            </div> */}

            <div className="mt-3 space-y-3">
              {data.map((obj, i) => (
                <div
                  key={i}
                  className="p-3 bg-gray-100 rounded flex items-center justify-between"
                >
                  <div>
                    <p className="text-black">
                      <strong>Task:</strong>
                      {obj.name}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => editData(i)} 
                      className="text-white h-7 w-[50px] rounded-lg bg-blue-600 cursor-pointer font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteData(i)}
                      className="text-white h-7 w-[70px] rounded-lg bg-red-600 cursor-pointer font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToDo;












// "use client";
// import React, { useState } from "react";
// import { toast } from "react-toastify";

// const ToDo = () => {
//   const [todo, setTodo] = useState({ name: "" });
//   const [data, setData] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!todo.name.trim()) return;

//     if (editIndex !== null) {
//       // EDIT MODE
//       const updatedData = [...data];
//       updatedData[editIndex] = todo;
//       setData(updatedData);
//       setEditIndex(null);
//       toast.success("Updated Successfully");
//     } else {
//       // ADD MODE
//       setData((prev) => [...prev, todo]);
//       toast.success("Added Successfully");
//     }
//     setTodo({ name: "" });
//   };

//   const editData = (index) => {
//     setTodo(data[index]);
//     setEditIndex(index);
//   };

//   // DELETE USING SLICE
//   const deleteData = (index) => {
//     const updatedData = [
//       ...data.slice(0, index),
//       ...data.slice(index + 1),
//     ];
//     setData(updatedData);
//     toast.success("Deleted Successfully");
//   };

//   return (
//     <div className="my-[100px]">
//       <div className="flex flex-col gap-4 border-red-400 rounded-md border-4 w-[400px] p-2 mx-auto items-center">
//         <h1 className="text-[20px] text-red-400 font-bold">TO DO</h1>

//         <form onSubmit={handleSubmit} className="flex gap-5">
//           <input
//             value={todo.name}
//             onChange={(e) => setTodo({ name: e.target.value })}
//             className="bg-orange-300 rounded-md outline-none p-4 text-white font-semibold"
//             type="text"
//           />
//           <button className="text-white h-10 w-[70px] rounded-lg bg-red-500 font-semibold">
//             {editIndex !== null ? "Update" : "Submit"}
//           </button>
//         </form>

//         {data.length > 0 && (
//           <div className="m-6 text-black w-full p-4 border-gray-300 rounded">
//             <h3 className="text-lg font-semibold mb-2">Submitted Data:</h3>

//             <div className="mt-3 space-y-3">
//               {data.map((obj, i) => (
//                 <div
//                   key={i}
//                   className="p-3 bg-gray-100 rounded flex justify-between"
//                 >
//                   <p>
//                     <strong>Name:</strong> {obj.name}
//                   </p>

//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => editData(i)}
//                       className="text-white h-7 w-[50px] rounded-lg bg-blue-600"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => deleteData(i)}
//                       className="text-white h-7 w-[70px] rounded-lg bg-red-600"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ToDo;

