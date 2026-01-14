// import React from 'react'
// import { FiShoppingBag } from "react-icons/fi";
// import { CiSearch } from "react-icons/ci";


// function Search() {
//   return (
//     <div>

//        <div className="bg-[url('/bgimg.png')] bg-cover bg-center h-[202px] w-full">
//        <h2 className='text-[36px] font-semibold text-center pt-3'>Store</h2>
//        <div className='flex justify-center gap-5'>
//        <div className='bg-white w-[539px] h-[48px] rounded-2xl  flex items-center px-5 gap-2'>
//         <CiSearch />
//         <input type='text' placeholder='Search for Kuntal Care'/>

//          </div>
//         <div className='bg-white w-[50px] h-[48px] flex justify-center items-center text-[26px]'><FiShoppingBag /></div>
        
//          </div>
// </div>
//     </div>
//   )
// }

// export default Search
import React from "react";
import { FiShoppingBag } from "react-icons/fi";
import { CiSearch } from "react-icons/ci";

function Search() {
  return (
    <div>
      {/* Background Section */}
      <div
        className="
          bg-[url('/bgimg.png')] bg-cover bg-center w-full
          h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px]
        "
      >
        {/* Title */}
        <h2
          className="
            text-center font-semibold pt-4
            text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px]
          "
        >
          Store
        </h2>

        {/* Search Area */}
        <div
          className="
            flex flex-col sm:flex-row justify-center items-center
            gap-3 sm:gap-4 md:gap-5 mt-4
            px-4
          "
        >
          {/* Search Box */}
          <div
            className="
              bg-white flex items-center gap-2 px-4
              rounded-2xl
              w-full sm:w-[420px] md:w-[500px] lg:w-[539px]
              h-[44px] md:h-[48px]
            "
          >
            <CiSearch className="text-[18px] md:text-[20px]" />
            <input
              type="text"
              placeholder="Search for Kuntal Care"
              className="w-full outline-none text-sm md:text-base"
            />
          </div>

          {/* Cart Icon */}
          <div
            className="
              bg-white flex justify-center items-center
              w-[44px] h-[44px] md:w-[48px] md:h-[48px]
              text-[22px] md:text-[26px]
              rounded-lg
            "
          >
            <FiShoppingBag />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Search;
