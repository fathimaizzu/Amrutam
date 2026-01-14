import React from "react";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io5";
import { IoLogoTwitter } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa";
import { ImPinterest2 } from "react-icons/im";

function Footer() {
  return (
    <div className="flex bg-[#DBE3DC] pt-15 pb-20">
      <div className="w-[30%] px-18 ">
        <h2 className="text-[#527A58] font-medium text-[20px]">Get in touch</h2>
        <h4 className="text-[18px] leading-12">support@amrutam.global</h4>
        <h4 className="leading-6">
          Amrutam Pharmaceuticals Pvt Ltd.,chitragupt ganj,Nai
          Sadak,Lashkar,Gwalior -474001
        </h4>
        <h4 className="leading-12">+91 9754656784</h4>
        <div className="flex gap-2 ">
          <div className="flex justify-center pt-2  w-[40px] h-[35px] bg-[#527A58] rounded-[100%]">
            <FaFacebookF />
          </div>
          <div className="flex justify-center pt-2 w-[40px] h-[35] bg-[#527A58] rounded-[200%]">
            <FaInstagram />
          </div>
          <div className="flex justify-center pt-2 w-[40px] h-[35] bg-[#527A58] rounded-[200%]">
            <IoLogoYoutube />
          </div>
          <div className=" flex justify-center pt-2 w-[40px] h-[35] bg-[#527A58] rounded-[200%]">
            <IoLogoTwitter />
          </div>
          <div className=" flex justify-center pt-2 w-[40px] h-[35] bg-[#527A58] rounded-[200%]">
            <FaLinkedinIn />
          </div>
          <div className=" flex justify-center pt-2 w-[40px] h-[35] bg-[#527A58] rounded-[100%]">
            <ImPinterest2 />
          </div>
        </div>
      </div>
      <div className="w-[30%] px-20">
        <h2 className="text-[#527A58] font-medium text-[20px] ">Information</h2>
        <h4 className="leading-6 pt-3">About Us</h4>
        <h4 className="leading-6">Terms and Conditions</h4>
        <h4 className="leading-6">Privacy Policy</h4>
        <h4 className="leading-6">Privacy Policy for Mobile Apps</h4>
        <h4 className="leading-6">Shipping,Return and Cancellation Policy</h4>
        <h4 className="leading-6">International Delivery</h4>
        <h4 className="leading-6">For Businesses,Hotels,and Resorts</h4>
      </div>
      <div className="w-[40%] px-25 ">
        <h2 className="text-[#527A58] font-medium text-[20px]">
          Subscribe to our Newsletter and join Amrutam Family today!
        </h2>
        <div className='bg-white w-[350px] h-[48px] rounded-3xl  flex items-center  flex justify-between mt-10'>
                <input type="text" placeholder="Your Email Address" className=" pl-3 outline-none"/>
                <button className=" bg-black text-white h-[48px] w-[100px] rounded-r-3xl">Subscribe</button>
        </div>
      </div>
    </div>
  );
}

export default Footer;
