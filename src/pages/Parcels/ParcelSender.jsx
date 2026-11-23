// import { useState } from "react";
// import { useForm } from "react-hook-form";

// const districts = [
//   "Bagerhat",
//   "Bandarban",
//   "Barguna",
//   "Barishal",
//   "Bhola",
//   "Bogura",
//   "Brahmanbaria",
//   "Chandpur",
//   "Chapainawabganj",
//   "Chattogram",
//   "Chuadanga",
//   "Cox's Bazar",
//   "Cumilla",
//   "Dhaka",
//   "Dinajpur",
//   "Faridpur",
//   "Feni",
//   "Gaibandha",
//   "Gazipur",
//   "Gopalganj",
//   "Habiganj",
//   "Jamalpur",
//   "Jashore",
//   "Jhalokati",
//   "Jhenaidah",
//   "Joypurhat",
//   "Khagrachhari",
//   "Khulna",
//   "Kishoreganj",
//   "Kurigram",
//   "Kushtia",
//   "Lakshmipur",
//   "Lalmonirhat",
//   "Madaripur",
//   "Magura",
//   "Manikganj",
//   "Meherpur",
//   "Moulvibazar",
//   "Munshiganj",
//   "Mymensingh",
//   "Naogaon",
//   "Narail",
//   "Narayanganj",
//   "Narsingdi",
//   "Natore",
//   "Netrokona",
//   "Nilphamari",
//   "Noakhali",
//   "Pabna",
//   "Panchagarh",
//   "Patuakhali",
//   "Pirojpur",
//   "Rajbari",
//   "Rajshahi",
//   "Rangamati",
//   "Rangpur",
//   "Satkhira",
//   "Shariatpur",
//   "Sherpur",
//   "Sirajganj",
//   "Sunamganj",
//   "Sylhet",
//   "Tangail",
//   "Thakurgaon",
// ];
// const ParcelSender = () => {
//   const { register } = useForm();
//   const [selectedDistrict, setSelectedDistrict] = useState("");
//   const [isOpen, setIsOpen] = useState(false);

//   const handleSelect = (district) => {
//     setSelectedDistrict(district);
//     setIsOpen(false); // click korar sathe sathe nijei off hoye jabe
//   };
//   return (
//     <div>
//       <label className="label text-base font-bold">Sender District</label>
//       <div className="collapse collapse-arrow bg-base-100 border border-gray-300 w-full">
//         <input
//           type="checkbox"
//           {...register("senderDistrict")}
//           checked={isOpen}
//           onChange={() => setIsOpen(!isOpen)}
//         />

//         {/* akhane select kora thakbe district name  */}
//         <div className="collapse-title text-base font-semibold">
//           {selectedDistrict || "Your District"}
//         </div>

//         {/* scroling list */}
//         <div className="collapse-content text-sm p-0">
//           <div className="max-h-56 overflow-y-auto flex flex-col divide-y divide-base-200 border-t border-base-300">
//             {districts.map((district) => (
//               <button
//                 type="button"
//                 key={district}
//                 onClick={() => handleSelect(district)}
//                 className={`w-full text-left px-4 py-2.5 transition ${
//                   selectedDistrict === district
//                     ? "bg-primary text-white font-semibold"
//                     : "hover:bg-base-200"
//                 }`}
//               >
//                 {district}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ParcelSender;
