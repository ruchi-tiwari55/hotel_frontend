// import React from "react";
// import { useDispatch } from "react-redux";
// import { addService } from "../redux/servicesCartSlice";
// import servicesData from "../data/servicesData";

// const Services = () => {
//   const dispatch = useDispatch();

//   const handleAddToCart = (service, detail) => {
//     dispatch(addService({ ...detail, serviceName: service.name }));
//   };

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
//       {servicesData.map((service, idx) => (
//         <div key={idx} className="bg-white shadow-md rounded-lg p-4">
//           <div className="flex items-center gap-2 text-xl font-semibold">
//             <span>{service.icon}</span> {service.name}
//           </div>
//           <p className="text-gray-600 mt-2">{service.description}</p>

//           <div className="mt-4">
//             {service.details.map((detail, i) => (
//               <div key={i} className="flex justify-between items-center mt-2">
//                 <span>{detail.item} - {detail.price}</span>
//                 <button
//                   className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
//                   onClick={() => handleAddToCart(service, detail)}
//                 >
//                   Pay
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Services;
