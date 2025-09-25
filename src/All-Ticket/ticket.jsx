// import React, { use, useState } from "react";
// import { toast } from "react-toastify";

// const Ticket = ({ ticketPromise, addTask, setAddTask, addResolve, setAddResolve }) => {
//   const ticketData = use(ticketPromise);


//   const [tickets, setTickets] = useState(ticketData);

//   const handleResolve = (task) => {
//     setAddResolve((prev) => [...prev, task]);
//     setAddTask((prev) => prev.filter((t) => t.id !== task.id));

  
//     setTickets((prev) => prev.filter((t) => t.id !== task.id));

//     toast("Task Resolved Successfully!!");
//   };

//   const handleAdd = (ticket) => {
//     toast("Task Added Successfully!!");
//     setAddTask((prev) => [...prev, ticket]);
//   };

//   return (
//     <div className="sm:px-[80px] px-[20px] mt-[80px]">
//       <h1 className="text-3xl font-bold mb-6">Customer Tickets</h1>
//       <div className="flex flex-col md:flex-row gap-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full md:w-[70%]">
//           {tickets.map((t) => (
//             <div
//               onClick={() => handleAdd(t)}
//               key={t.id}
//               className="p-4 rounded-lg shadow bg-white hover:shadow-lg transition"
//             >
//               <div className="flex justify-between items-start mb-2">
//                 <h3 className="text-lg font-semibold text-gray-800">{t.title}</h3>
//                 <span
//                   className={`text-sm font-medium px-2 py-1 rounded-full ${
//                     t.status === "In-Progress"
//                       ? "bg-yellow-100 text-yellow-700"
//                       : t.status === "Resolved"
//                       ? "bg-red-100 text-red-700"
//                       : "bg-gray-100 text-gray-700"
//                   }`}
//                 >
//                   {t.status}
//                 </span>
//               </div>
//               <p className="text-gray-600 mb-4">{t.description}</p>
//               <div className="flex justify-between items-center text-sm text-gray-500">
//                 <p>#{t.id}</p>
//                 <span
//                   className={`px-2 py-1 rounded-full text-xs font-semibold ${
//                     t.priority === "HIGH"
//                       ? "bg-red-100 text-red-700"
//                       : t.priority === "MEDIUM"
//                       ? "bg-yellow-100 text-yellow-700"
//                       : "bg-green-100 text-green-700"
//                   }`}
//                 >
//                   {t.priority} PRIORITY
//                 </span>
//                 <p>{t.customer}</p>
//                 <p>{new Date(t.createdAt).toLocaleDateString()}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="flex flex-col gap-6 w-full md:w-[30%]">
//           <div className="p-4 rounded-lg shadow bg-white">
//             <h1 className="text-xl font-semibold mb-2">Task Status</h1>
//             {addTask.length === 0 ? (
//               <p>Select a ticket to add to Task Status</p>
//             ) : (
//               <div className="flex flex-col gap-2">
//                 {addTask.map((task, i) => (
//                   <div
//                     key={i}
//                     className="flex flex-col items-center bg-white shadow-xl p-5 rounded-lg"
//                   >
//                     <h1 className="text-xl font-semibold">{task.title}</h1>
//                     <button
//                       className="w-full py-3 mt-2 cursor-pointer bg-green-500 text-white text-sm rounded"
//                       onClick={() => handleResolve(task)}
//                     >
//                       Complete
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           <div className="p-4 rounded-lg shadow bg-white">
//             <h1 className="text-xl font-semibold mb-2">Resolved Task</h1>
//             {addResolve.length === 0 ? (
//               <p>No resolved tasks yet.</p>
//             ) : (
//               <div className="flex flex-col gap-2">
//                 {addResolve.map((task, i) => (
//                   <div
//                     key={i}
//                     className="flex flex-col items-center bg-white shadow-xl p-5 rounded-lg"
//                   >
//                     <h1 className="text-xl font-semibold">{task.title}</h1>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Ticket;
