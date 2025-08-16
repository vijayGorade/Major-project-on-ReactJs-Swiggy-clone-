
import EachNestedTonestedComponents from "./EachnestedTonested";


function EachNestedItems({ nestedItems,vrgOrNotCheck }) {
  const item = nestedItems?.card?.info;
  const isVeg = item?.isVeg === 1;



  return <>
  {
vrgOrNotCheck==="veg"?(isVeg? <EachNestedTonestedComponents nestedItems={nestedItems}/>:""):(vrgOrNotCheck==="nonveg"?(!isVeg? <EachNestedTonestedComponents nestedItems={nestedItems}/>:""): <EachNestedTonestedComponents nestedItems={nestedItems}/>)

  }
  
  </>




























//   return <>
//   {
// vrgOrNotCheck==="veg"?(isVeg?<div className="flex w-[80%] justify-between items-start p-4 border-b border-gray-300">
//       <div className="w-[65%] space-y-2 text-left">
//         <img
//           className="w-5 h-5 object-cover"
//           src={
//             isVeg
//               ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnA_HF3NAPvORJX0cxM5OWweLygJR9_sKpFg&s"
//               : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTINFWPFlIwIGkKZksoI0Kjr1V9jOU4fl86hw&s"
//           }
//           alt={isVeg ? "Veg" : "Non-Veg"}
//         />
//         <h1 className="text-lg font-semibold ">{item?.name}</h1>
//         <h2 className="text-gray-700 font-medium">
//           ₹{item?.price / 100}{" "}
//           {item?.finalPrice && item?.finalPrice !== item?.price && (
//             <span className="line-through text-sm text-red-500 ml-2">
//               ₹{item?.finalPrice / 100}
//             </span>
//           )}
//         </h2>
//         <div className="flex items-center gap-1 text-green-700 font-semibold">
//           <svg
//             width="14"
//             height="14"
//             viewBox="0 0 14 14"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//             role="img"
//           >
//             <rect width="14" height="14" fill="white" />
//             <path
//               d="M5.67163 3.99166C6.22068 2.34179 6.49521 1.51686 7 1.51686C7.50479 1.51686 7.77932 2.34179 8.32837 3.99166L8.65248 4.96556H9.60668C11.4122 4.96556 12.315 4.96556 12.4703 5.45302C12.6256 5.94049 11.8893 6.4628 10.4167 7.50744L9.67376 8.03444L9.97544 8.94095C10.5325 10.615 10.8111 11.452 10.4033 11.754C9.99553 12.056 9.27604 11.5457 7.83705 10.5249L7 9.93112L6.16295 10.5249C4.72396 11.5457 4.00447 12.056 3.5967 11.754C3.18893 11.452 3.46747 10.615 4.02456 8.94095L4.04557 8.87783C4.18081 8.47145 4.24843 8.26825 4.18684 8.08006C4.12525 7.89187 3.94958 7.76725 3.59824 7.51802C2.11566 6.46633 1.37437 5.94049 1.52971 5.45302C1.68504 4.96556 2.5878 4.96556 4.39332 4.96556H5.34752L5.67163 3.99166Z"
//               fill="#116649"
//             />
//           </svg>
//           <span>{(item?.price / 10000).toFixed(1)}</span>
//         </div>
//         {item?.description && (
//           <p className="text-[17px] text-gray-600">{item.description}</p>
//         )}
//       </div>
//       <div className="w-[35%] flex justify-end">
//         <img
//           className="w-[156px] h-[144px] rounded-2xl object-cover"
//           src={
//             "https://media-assets.swiggy.com/swiggy/image/upload/" +
//             item?.imageId
//           }
//           alt={item?.name}
//         />
//       </div>
//     </div>:""):(vrgOrNotCheck==="nonveg"?(!isVeg?<div className="flex w-[80%] justify-between items-start p-4 border-b border-gray-300">
//       <div className="w-[65%] space-y-2 text-left">
//         <img
//           className="w-5 h-5 object-cover"
//           src={
//             isVeg
//               ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnA_HF3NAPvORJX0cxM5OWweLygJR9_sKpFg&s"
//               : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTINFWPFlIwIGkKZksoI0Kjr1V9jOU4fl86hw&s"
//           }
//           alt={isVeg ? "Veg" : "Non-Veg"}
//         />
//         <h1 className="text-lg font-semibold ">{item?.name}</h1>
//         <h2 className="text-gray-700 font-medium">
//           ₹{item?.price / 100}{" "}
//           {item?.finalPrice && item?.finalPrice !== item?.price && (
//             <span className="line-through text-sm text-red-500 ml-2">
//               ₹{item?.finalPrice / 100}
//             </span>
//           )}
//         </h2>
//         <div className="flex items-center gap-1 text-green-700 font-semibold">
//           <svg
//             width="14"
//             height="14"
//             viewBox="0 0 14 14"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//             role="img"
//           >
//             <rect width="14" height="14" fill="white" />
//             <path
//               d="M5.67163 3.99166C6.22068 2.34179 6.49521 1.51686 7 1.51686C7.50479 1.51686 7.77932 2.34179 8.32837 3.99166L8.65248 4.96556H9.60668C11.4122 4.96556 12.315 4.96556 12.4703 5.45302C12.6256 5.94049 11.8893 6.4628 10.4167 7.50744L9.67376 8.03444L9.97544 8.94095C10.5325 10.615 10.8111 11.452 10.4033 11.754C9.99553 12.056 9.27604 11.5457 7.83705 10.5249L7 9.93112L6.16295 10.5249C4.72396 11.5457 4.00447 12.056 3.5967 11.754C3.18893 11.452 3.46747 10.615 4.02456 8.94095L4.04557 8.87783C4.18081 8.47145 4.24843 8.26825 4.18684 8.08006C4.12525 7.89187 3.94958 7.76725 3.59824 7.51802C2.11566 6.46633 1.37437 5.94049 1.52971 5.45302C1.68504 4.96556 2.5878 4.96556 4.39332 4.96556H5.34752L5.67163 3.99166Z"
//               fill="#116649"
//             />
//           </svg>
//           <span>{(item?.price / 10000).toFixed(1)}</span>
//         </div>
//         {item?.description && (
//           <p className="text-[17px] text-gray-600">{item.description}</p>
//         )}
//       </div>
//       <div className="w-[35%] flex justify-end">
//         <img
//           className="w-[156px] h-[144px] rounded-2xl object-cover"
//           src={
//             "https://media-assets.swiggy.com/swiggy/image/upload/" +
//             item?.imageId
//           }
//           alt={item?.name}
//         />
//       </div>
//     </div>:""):<div className="flex w-[80%] justify-between items-start p-4 border-b border-gray-300">
//       <div className="w-[65%] space-y-2 text-left">
//         <img
//           className="w-5 h-5 object-cover"
//           src={
//             isVeg
//               ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnA_HF3NAPvORJX0cxM5OWweLygJR9_sKpFg&s"
//               : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTINFWPFlIwIGkKZksoI0Kjr1V9jOU4fl86hw&s"
//           }
//           alt={isVeg ? "Veg" : "Non-Veg"}
//         />
//         <h1 className="text-lg font-semibold ">{item?.name}</h1>
//         <h2 className="text-gray-700 font-medium">
//           ₹{item?.price / 100}{" "}
//           {item?.finalPrice && item?.finalPrice !== item?.price && (
//             <span className="line-through text-sm text-red-500 ml-2">
//               ₹{item?.finalPrice / 100}
//             </span>
//           )}
//         </h2>
//         <div className="flex items-center gap-1 text-green-700 font-semibold">
//           <svg
//             width="14"
//             height="14"
//             viewBox="0 0 14 14"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//             role="img"
//           >
//             <rect width="14" height="14" fill="white" />
//             <path
//               d="M5.67163 3.99166C6.22068 2.34179 6.49521 1.51686 7 1.51686C7.50479 1.51686 7.77932 2.34179 8.32837 3.99166L8.65248 4.96556H9.60668C11.4122 4.96556 12.315 4.96556 12.4703 5.45302C12.6256 5.94049 11.8893 6.4628 10.4167 7.50744L9.67376 8.03444L9.97544 8.94095C10.5325 10.615 10.8111 11.452 10.4033 11.754C9.99553 12.056 9.27604 11.5457 7.83705 10.5249L7 9.93112L6.16295 10.5249C4.72396 11.5457 4.00447 12.056 3.5967 11.754C3.18893 11.452 3.46747 10.615 4.02456 8.94095L4.04557 8.87783C4.18081 8.47145 4.24843 8.26825 4.18684 8.08006C4.12525 7.89187 3.94958 7.76725 3.59824 7.51802C2.11566 6.46633 1.37437 5.94049 1.52971 5.45302C1.68504 4.96556 2.5878 4.96556 4.39332 4.96556H5.34752L5.67163 3.99166Z"
//               fill="#116649"
//             />
//           </svg>
//           <span>{(item?.price / 10000).toFixed(1)}</span>
//         </div>
//         {item?.description && (
//           <p className="text-[17px] text-gray-600">{item.description}</p>
//         )}
//       </div>
//       <div className="w-[35%] flex justify-end">
//         <img
//           className="w-[156px] h-[144px] rounded-2xl object-cover"
//           src={
//             "https://media-assets.swiggy.com/swiggy/image/upload/" +
//             item?.imageId
//           }
//           alt={item?.name}
//         />
//       </div>
//     </div>)

//   }
  
//   </>


  
}

export default EachNestedItems;
