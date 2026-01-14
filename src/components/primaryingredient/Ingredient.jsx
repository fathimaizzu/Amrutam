// import React from "react";
// import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

// function Ingredient() {
//     const products = [
//   {
//     id: 1,
//     image: "/shampoo.png",
//     title: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural...",
//     price: "₹654",
//   },
//   {
//     id: 2,
//     image: "/shampoo.png",
//     title: "Amrutam Kuntal Care Herbal Shampoo | Herbal & Sulphate Free",
//     price: "₹720",
//   },
//   {
//     id: 3,
//     image: "/shampoo.png",
//     title: "Amrutam Kuntal Care Herbal Shampoo | Herbal & Sulphate Free",
//     price: "₹720",
//   },
//   {
//     id: 4,
//     image: "/shampoo.png",
//     title: "Amrutam Kuntal Care Herbal Shampoo | Herbal & Sulphate Free",
//     price: "₹720",
//   },
// ];

//   return (
//     <div className="bg-[#FFF7E2] px-25 pt-10">
//       <button className="border-[#3A643B] border-[1px] w-[101px] h-[46px] flex justify-center items-center rounded-xl text-[#3A643B]">
//         <p>
//           <MdOutlineKeyboardArrowLeft />
//         </p>
//         <p>Back</p>
//       </button>
//       <div className="flex pt-10 ">
//         <div className="w-[50%]">
//           <div className="border-1 border-[#A9A9A9] rounded-lg w-[375px] h-[375px]">
//             <img src="/cloves.png" className="px-10 pt-10" />
//           </div>
//           <h1 className="text-[36px] font-semibold pt-20">Gokhru</h1>
//           <p className="text-[#2E2F2E] pt-5 leading-7">
//             Also known as Tribulus, it's used to prevent infections and manage
//             <br />
//             diabetes. It's known for its potential to boost testosterone levels
//             and <br />
//             improve reproductive health
//           </p>
//         </div>
//         <div className="w-[50%]">
//           <h1 className="text-[24px] ">
//             Products with{" "}
//             <span className="font-bold text-[24px]">"Gokhru"</span> as primary
//             ingredient
//           </h1>
//          <div className="pt-10">
//   {products.map((item) => (
//     <div key={item.id} className="flex pt-10">
//       <div>
//         <img src={item.image} />
//       </div>

//       <div className="px-10">
//         <h2>{item.title}</h2>
//         <p className="leading-10">{item.price}</p>
//       </div>
//     </div>
//   ))}
// </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default Ingredient;


import React from "react";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

/* ---------------- Prakriti Circle Component ---------------- */
const PrakritiCircle = ({ title, percent, color, icon }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-[140px] h-[140px]">
        <svg className="w-full h-full rotate-[-90deg]">
          {/* Background */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="#EADFC4"
            strokeWidth="10"
            fill="none"
          />
          {/* Progress */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={color}
            strokeWidth="10"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Icon */}
        <div className="absolute inset-0 flex items-center justify-center text-3xl">
          {icon}
        </div>
      </div>

      <p className="text-[#5B5B5B] font-medium">{title}</p>
    </div>
  );
};

/* ---------------- Main Component ---------------- */
function Ingredient() {
  const products = [
    {
      id: 1,
      image: "/shampoo.png",
      title: "Amrutam Kuntal Care Herbal Shampoo | Healthy, Natural...",
      price: "₹654",
    },
    {
      id: 2,
      image: "/shampoo.png",
      title: "Amrutam Kuntal Care Herbal Shampoo | Herbal & Sulphate Free",
      price: "₹720",
    },
    {
      id: 3,
      image: "/shampoo.png",
      title: "Amrutam Kuntal Care Herbal Shampoo | Herbal & Sulphate Free",
      price: "₹720",
    },
    {
      id: 4,
      image: "/shampoo.png",
      title: "Amrutam Kuntal Care Herbal Shampoo | Herbal & Sulphate Free",
      price: "₹720",
    },
  ];

  return (
    <div className="bg-[#FFF7E2] px-25 pt-10 pb-10">
      {/* Back Button */}
      <button className="border-[#3A643B] border-[1px] w-[101px] h-[46px] flex justify-center items-center rounded-xl text-[#3A643B]">
        <MdOutlineKeyboardArrowLeft />
        <span>Back</span>
      </button>

      {/* Ingredient Section */}
      <div className="flex pt-10">
        <div className="w-[50%]">
          <div className="border border-[#A9A9A9] rounded-lg w-[375px] h-[375px]">
            <img src="/cloves.png" className="px-10 pt-10" />
          </div>

          <h1 className="text-[36px] font-semibold pt-20">Gokhru</h1>
          <p className="text-[#2E2F2E] pt-5 leading-7">
            Also known as Tribulus, it's used to prevent infections and manage
            <br />
            diabetes. It's known for its potential to boost testosterone levels
            and <br />
            improve reproductive health
          </p>
        </div>

        {/* Products Section */}
        <div className="w-[50%]">
          <h1 className="text-[24px]">
            Products with{" "}
            <span className="font-bold">"Gokhru"</span> as primary ingredient
          </h1>

          <div className="pt-10">
            {products.map((item) => (
              <div key={item.id} className="flex items-center pt-10 gap-6">
                <img src={item.image} className="w-20 h-20" />

                <div>
                  <h2 className="text-[16px]">{item.title}</h2>
                  <p className="leading-10 font-semibold">{item.price}</p>
                </div>
              </div>
            ))}
          </div>


           <div className="mt-28 bg-[#FFF3D6] rounded-[40px] p-14">
        <h2 className="text-[20px] font-semibold mb-10">
          Gokhru Impact
        </h2>

        <div className="flex justify-between">
          <PrakritiCircle
            title="Vata Balanced"
            percent={60}
            color="#3B82F6"
            icon="🌀"
          />
          <PrakritiCircle
            title="Kapha Balanced"
            percent={20}
            color="#2F6B3C"
            icon="🍃"
          />
          <PrakritiCircle
            title="Pitta Unbalanced"
            percent={40}
            color="#FB923C"
            icon="🔥"
          />
        </div>
      </div>


        </div>
      </div>

      {/* ---------------- Prakriti Impact Section ---------------- */}
     
    </div>
  );
}

export default Ingredient;
