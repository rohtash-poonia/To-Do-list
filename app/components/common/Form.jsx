// "use client"
// import React, { useState } from 'react'

// const Form = () => {
//     const [form,setForm] = useState("")
//   return (
//     <div>
//       <form  className="flex flex-col gap-2 m-7 p-5 bg-[gray]">
//         <input className="p-2  bg-orange-200" type="text" placeholder="Name" />
//         <input
//           onChange={(e) => {
//             if (e.target.value.length ===10); 
//           }}
//           value={form}
//           className={` ${ form.e.length=== 10 ? 'border-gray-400' : form.e.length===0 ? "border-orange-200":"border-red-400" } p-2 bg-orange-200`}
//           type="number"
//           placeholder="Phone no.."
//         />
//         <input className="p-2 bg-orange-200" type="email" placeholder="Email" />
//         <textarea
//           className="h-[200px] p-2   bg-orange-200"
//           placeholder="description"
//         ></textarea>
//         <input
//           className="bg-orange-200 h-10 w-[70px] cursor-pointer rounded-lg"
//           type="submit"
//           value="Submit"
//         />
//       </form>
//     </div>
//   );
// }

// export default Form