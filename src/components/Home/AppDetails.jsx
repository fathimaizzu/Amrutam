import React from "react";

function AppDetails() {
  return (
    <div className=" flex bg-[#FFF7E2] pt-20 border-t-2 border-[#e0dbd0]  ">
      <div className="w-[50%]">
        <h2 className="text-[36px] font-bold text-[#3A643B] px-20">
          Download Amrutam Ayurveda App Now
        </h2>
        <p className="text-[20px] text-[#676767] px-55 pl-20  pt-5">
          The Amrutam Ayurveda App is your one-stop app for all things Ayurveda!
          Apart from mimicking the website, the app has added benefits
        </p>
        <div className="grid grid-cols-2  gap-10 px-20 mr-35 pt-6 ">
          <div className="flex  gap-5 border-1  border-[#94A789] rounded-2xl p-3 px-5">
            <div className="border-1 border-[#3A643B] rounded-[100%] w-[50px] h-[40px]  flex justify-center items-center">
              <img src="/bubble1.png" />
            </div>
            <p className="text-[#3A643B]">Access to Prescriptions</p>
          </div>

          <div className="flex  gap-5 border-1 border-[#94A789] rounded-2xl p-3 px-5">
            <div className="border-1 border-[#3A643B] rounded-[100%] w-[50px] h-[40px]  flex justify-center items-center">
              <img src="/bubble1.png" />
            </div>
            <p className="text-[#3A643B]">Access to Prescriptions</p>
          </div>

          <div className="flex  gap-5 border-1 border-[#94A789] rounded-2xl p-3 px-5">
            <div className="border-1 border-[#3A643B] rounded-[100%] w-[50px] h-[40px]  flex justify-center items-center">
              <img src="/bubble1.png" />
            </div>
            <p className="text-[#3A643B]">Access to Prescriptions</p>
          </div>

          <div className="flex  gap-5 border-1 border-[#94A789] rounded-2xl p-3 px-5">
            <div className="border-1 border-[#3A643B] rounded-[100%] w-[50px] h-[40px]  flex justify-center items-center">
              <img src="/bubble1.png" />
            </div>
            <p className="text-[#3A643B]">Access to Prescriptions</p>
          </div>
        </div>
        <div className="flex mt-15 mb-20 ml-20 gap-2">
            <img src="/playstore.png" className=""/>
            <img src="/appstore.png"/>
        </div>
      </div>
      <div className="w-[50%] relative">
        <img src="/mob.png" className="pl-100 " />
        <img src="/arrow1.png" className="absolute top-18.5 left-79.5 " />
        <img src="/arrow2.png" className="absolute top-25.5 left-77.5" />
        <img src="/time.png" className=" absolute top-40 left-30 " />
        <div className="w-[160px] bg-[#DFDFC7] rounded-2xl px-10  pt-5 absolute left-70 top-100 ">
            <img src="/people.png"/>
         <p className="text-center text-[18px] text-[#3A643B]">10K+</p>
         <p className="text-[14px] text-[#3A643B]">Downloads</p>
            
        </div>
        <img src="/arrow3.png" className="absolute top-100 left-120 "/>
         <img src="/arrow4.png" className="absolute top-108 left-120 "/>
      </div>
    </div>
  );
}

export default AppDetails;
