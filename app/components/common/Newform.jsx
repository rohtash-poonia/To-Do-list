// import React, { useState } from 'react'

// const Newform = () => {
//   const [form, setForm] = useState()
//   return (
//     <div>
//       <form>
//         <h1 className=" text-4xl text-center "> New Form Component</h1>
//         <div className="max-w-150 w-full flex gap-6 mt-10 mx-auto  p-5 flex-col  bg-red-200">
//           <input
//             className=" max-w-112.5 bg-amber-100 text-lg  w-full outline-none pl-1 "
//             type="text"
//             placeholder=" Name "
//           />
//           <input
//           onChange={(e) => setForm({...form, phone: e.target.value} )}
//             className=" max-w-112.5 bg-amber-100 text-lg  w-full outline-none pl-1 "
//             type="number"
//             placeholder=" phone number "
//           />
//           <input
//             className=" max-w-112.5   bg-amber-100 text-lg  w-full outline-none pl-1 "
//             type="email"
//             placeholder=" email "
//           />
//           <textarea
//             className="max-w-112.5 w-full outline-none h-[150px]   bg-amber-100"
//             name="message"
//             placeholder="Description"
//             id=""
//           ></textarea>
//           <input
//             className="h-10 rounded-3xl cursor-pointer w-[100px] bg-black text-white font-demibold"
//             type="submit"
//           />
//         </div>
//       </form>
//     </div>
//   );
// }

// export default Newform