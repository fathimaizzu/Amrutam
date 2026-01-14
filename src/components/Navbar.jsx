// // "use client";
// // import Link from "next/link";
// // import React from "react";
// // import { CiPhone } from "react-icons/ci";
// // import { IoIosArrowDown } from "react-icons/io";

// // function Navbar() {
// //   const menuItems = [
// //     { name: "Home", path: "/user/home" },
// //     { name: "Find doctors", path: "/user/finddoctors" },
// //     { name: "Lab tests", path: "/user/ingredients" },
// //     { name: "Shop", path: "/user/shopping" },
// //     { name: "Forum", path: "/user/Forum" },
// //     { name: "About Us", path: "/user/AboutUs" },
// //   ];

// //   return (
// //     <div className=" bg-[#FFF7E2] w-full">
// //       <div className=" ">
// //         <div className="flex items-center ">
// //           <p className="text-[#94A789] ">
// //             <CiPhone />
// //           </p>
// //           <p className="text-[#527A58] text-start "> +91 9826352321</p>
         
// //         </div>
// //          <img src="/amrutamLogo.png" alt="logo" className=" mx-auto " />
// //       </div>
// //       <div className=" flex pt-5 pb-2 text-[#527A58]  font-semibold lg:text-[14px] xl:text-[16px] justify-between  ">
// //         <div className="w-1/5"></div>
// //         <div className=" flex xl:gap-6 2xl:gap-10  w-3/5 justify-center">
         
// //           {menuItems.map((item) => (
// //             <Link key={item.name} href={item.path}>
// //               {item.name}
// //             </Link>
// //           ))}
// //         </div>

// //         <div className="flex xl:gap-4 2xl:gap-5 justify-center items-center w-1/5">
// //           <div className="">
// //             <div className="bg-[#C2CAAF] rounded-[100%] w-[40px] h-[40px] flex justify-center items-center">
// //               <img src="/navimg1.png" className="size-[24px]" />
// //             </div>
// //           </div>
// //           <div className="">
// //             <div className="bg-[#C2CAAF] rounded-[100%] w-[40px] h-[40px] flex justify-center items-center">
// //               <img src="/navimg2.png" className="size-[24px]" />
// //             </div>
// //           </div>
// //           <div className="">
// //             <div className="bg-[#C2CAAF] rounded-[100%] w-[40px] h-[40px] flex justify-center items-center">
// //               <img src="/navimg3.png" className="size-[24px]" />
// //             </div>
// //           </div>
// //           <div className="">
// //             <div className="bg-[#C2CAAF] rounded-[100%] w-[40px] h-[40px] flex justify-center items-center">
// //               <img src="/navimg4.png" className="size-[24px]" />
// //             </div>
// //           </div>

// //           <IoIosArrowDown />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Navbar;


// "use client";
// import Link from "next/link";
// import React from "react";
// import { CiPhone } from "react-icons/ci";
// import { IoIosArrowDown } from "react-icons/io";

// function Navbar() {
//   const menuItems = [
//     { name: "Home", path: "/user/home" },
//     { name: "Find doctors", path: "/user/finddoctors" },
//     { name: "Lab tests", path: "/user/ingredients" },
//     { name: "Shop", path: "/user/shopping" },
//     { name: "Forum", path: "/user/Forum" },
//     { name: "About Us", path: "/user/AboutUs" },
//   ];

//   return (
//     <div className="bg-[#FFF7E2] w-full">
//       {/* Top Section */}
//       <div className="flex flex-col sm:flex-row items-center justify-between px-4 lg:px-10 py-3">
//         {/* Phone */}
//         <div className="flex items-center gap-2 text-[#527A58] text-sm md:text-base">
//           <CiPhone className="text-[#94A789]" />
//           <p>+91 9826352321</p>
//         </div>

//         {/* Logo */}
//         <img
//           src="/amrutamLogo.png"
//           alt="logo"
//           className="mx-auto  w-[110px] md:w-[140px] lg:w-[160px]"
//         />
//       </div>

//       {/* Bottom Navbar */}
//       <div className="flex items-center justify-between text-[#527A58] font-semibold 
//         px-4 md:px-8 lg:px-12 pt-4 pb-2
//         text-sm md:text-[14px] xl:text-[16px]">

//         {/* Spacer */}
//         <div className="hidden lg:block w-1/5"></div>

//         {/* Menu */}
//         <div className="flex flex-wrap justify-center gap-4 md:gap-5 xl:gap-8 w-full lg:w-3/5">
//           {menuItems.map((item) => (
//             <Link
//               key={item.name}
//               href={item.path}
//               className="hover:text-[#3f5f43] transition"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         {/* Icons */}
//         <div className="hidden md:flex gap-3 lg:gap-4 items-center w-1/5 justify-end">
//           {[1, 2, 3, 4].map((i) => (
//             <div
//               key={i}
//               className="bg-[#C2CAAF] rounded-full 
//             h-[34px] lg:w-[70px] lg:h-[30px] 
//               flex justify-center items-center"
//             >
//               <img src={`/navimg${i}.png`} className="lg:w-[20px]" />
//             </div>
//           ))}
//           <IoIosArrowDown />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

// "use client";
// import Link from "next/link";
// import React, { useState } from "react";
// import { CiPhone } from "react-icons/ci";
// import { IoIosArrowDown } from "react-icons/io";
// import { HiMenuAlt3, HiX } from "react-icons/hi";

// function Navbar() {
//   const [open, setOpen] = useState(false);

//   const menuItems = [
//     { name: "Home", path: "/user/home" },
//     { name: "Find doctors", path: "/user/finddoctors" },
//     { name: "Lab tests", path: "/user/ingredients" },
//     { name: "Shop", path: "/user/shopping" },
//     { name: "Forum", path: "/user/Forum" },
//     { name: "About Us", path: "/user/AboutUs" },
//   ];

//   return (
//     <div className="bg-[#FFF7E2] w-full">
//       {/* Top Section */}
//       <div className="flex flex-col sm:flex-row items-center justify-between px-4 lg:px-10 py-3">
//         {/* Phone */}
//         <div className="flex items-center gap-2 text-[#527A58] text-sm md:text-base">
//           <CiPhone className="text-[#94A789]" />
//           <p>+91 9826352321</p>
//         </div>

//         {/* Logo */}
//         <img
//           src="/amrutamLogo.png"
//           alt="logo"
//           className=" mx-auto w-[110px] md:w-[140px] lg:w-[160px]"
//         />

//         {/* Hamburger (lg & below) */}
//         <button
//           className="  xl:hidden text-3xl text-[#527A58] "
//           onClick={() => setOpen(!open)}
//         >
//           {open ? <HiX /> : <HiMenuAlt3 />}
//         </button>
//       </div>

//       {/* Bottom Navbar */}
//       <div
//         className="flex items-center justify-between text-[#527A58] font-semibold 
//         px-4 md:px-8 lg:px-12 pt-4 pb-2
//         text-sm md:text-[14px] xl:text-[16px]"
//       >
//         {/* Spacer */}
//         <div className="hidden xl:block w-1/5"></div>

//         {/* Desktop Menu (XL only) */}
//         <div className="hidden xl:flex justify-center gap-8 w-3/5">
//           {menuItems.map((item) => (
//             <Link
//               key={item.name}
//               href={item.path}
//               className="hover:text-[#3f5f43] transition"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         {/* Icons (md and up) */}
//         <div className="hidden md:flex gap-3 lg:gap-4 items-center w-1/5 justify-end">
//           {[1, 2, 3, 4].map((i) => (
//             <div
//               key={i}
//               className="bg-[#C2CAAF] rounded-full 
//               h-[34px] w-[34px] lg:w-[40px] lg:h-[40px]
//               flex justify-center items-center"
//             >
//               <img src={`/navimg${i}.png`} className="relative w-[18px] lg:w-[20px]" />
//             </div>
//           ))}
//           <IoIosArrowDown />
//         </div>
//       </div>

//       {/* Mobile / Tablet Dropdown (lg & below) */}
//      {open && (
//   <div className="   absolute right-0 top-full 
        
//         bg-[#FFF7E2] shadow-lg rounded-xl
//         flex flex-col items-start gap-3 py-4 px-4
//         font-semibold text-[#527A58]

//         ">
    
//     {menuItems.map((item) => (
//       <Link
//         key={item.name}
//         href={item.path}
//         onClick={() => setOpen(false)}
//         className="hover:text-[#3f5f43] transition w-full"
//       >
//         {item.name}
//       </Link>
//     ))}
//   </div>
// )}

//     </div>
//   );
// }

// export default Navbar;

"use client";
import Link from "next/link";
import React, { useState } from "react";
import { CiPhone } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { HiMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/user/home" },
    { name: "Find doctors", path: "/user/finddoctors" },
    { name: "Lab tests", path: "/user/ingredients" },
    { name: "Shop", path: "/user/shopping" },
    { name: "Forum", path: "/user/Forum" },
    { name: "About Us", path: "/user/AboutUs" },
  ];

  return (
    <div className="bg-[#FFF7E2] w-full">
      {/* Top Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between px-4 lg:px-10 py-3">
        {/* Phone */}
        <div className="flex items-center gap-2 text-[#527A58] text-sm md:text-base">
          <CiPhone className="text-[#94A789]" />
          <p>+91 9826352321</p>
        </div>

        {/* Logo */}
        <img
          src="/amrutamLogo.png"
          alt="logo"
          className="mx-auto w-[110px] md:w-[140px] lg:w-[160px]"
        />

        {/* Hamburger + Dropdown */}
        <div className="relative xl:hidden">
          <button
            className="text-3xl text-[#527A58]"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>

          {open && (
            <div
              className="
                absolute right-0 top-full
                mt-1 w-[200px]
                bg-[#FFF7E2] shadow-lg rounded-xl
                flex flex-col items-start gap-3
                py-4 px-4
                font-semibold text-[#527A58]
                z-50
              "
            >
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setOpen(false)}
                  className="hover:text-[#3f5f43] transition w-full"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navbar */}
      <div
        className="flex items-center justify-between text-[#527A58] font-semibold 
        px-4 md:px-8 lg:px-12 pt-4 pb-2
        text-sm md:text-[14px] xl:text-[16px]"
      >
        {/* Spacer */}
        <div className="hidden xl:block w-1/5"></div>

        {/* Desktop Menu (XL only) */}
        <div className="hidden xl:flex justify-center gap-8 w-3/5">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className="hover:text-[#3f5f43] transition"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Icons (md and up) */}
        <div className="hidden md:flex gap-3 lg:gap-4 items-center w-1/5 justify-end">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-[#C2CAAF] rounded-full 
              h-[34px] w-[34px] lg:w-[40px] lg:h-[40px]
              flex justify-center items-center"
            >
              <img
                src={`/navimg${i}.png`}
                className="w-[18px] lg:w-[20px]"
              />
            </div>
          ))}
          <IoIosArrowDown />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
