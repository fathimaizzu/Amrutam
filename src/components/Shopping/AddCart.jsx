
"use client"
import React, { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";

function AddCart() {
  const ingredients=[{img:"/shatavar.png",name:"Shatavar",description:"Naturally enhances brain and relieves pain"},
    {img:"/shatavar.png",name:"Shatavar",description:"Naturally enhances brain and relieves pain"},
    {img:"/shatavar.png",name:"Shatavar",description:"Naturally enhances brain and relieves pain"},
    {img:"/shatavar.png",name:"Shatavar",description:"Naturally enhances brain and relieves pain"}
  ]


  
  const [qty, setQty] = useState(1);

  const increase = () => setQty(qty + 1);
  const decrease = () => qty > 1 && setQty(qty - 1);

  return (
    <div className="bg-[#FFF7E2] px-20 flex">
      {/* LEFT IMAGE */}
      <div className="w-[50%]">
        <img src="/spa.png" className="w-250 h-150" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="w-[50%] px-10">
        <h2 className="text-[22px] font-medium">
          Amrutam Kuntal Care Hair Spa | Do-It-Yourself Hair Treatment
        </h2>

        <div className="flex gap-3">
          <p className="flex text-amber-400 pt-3 gap-2 text-[20px]">
            <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
          </p>
          <p className="pt-2 text-[#9F9D94] text-[18px]">(204 reviews)</p>
        </div>

        <p className="text-[20px] font-medium">₹ 649</p>

        {/* SIZE BUTTONS */}
        <div className="flex gap-3 pt-5">
          <button className="rounded-2xl bg-[#EAF2EA] w-[82px] h-[36px] hover:border-2 hover:bg-white mt-3">
            200 ml
          </button>
          <button className="rounded-2xl bg-[#EAF2EA] w-[82px] h-[36px] hover:border-2 hover:bg-white mt-3">
            100 ml
          </button>
          <button className="rounded-2xl bg-[#EAF2EA] w-[82px] h-[36px] hover:border-2 hover:bg-white mt-3">
            Pack of 3
          </button>
        </div>

        {/* CART QUANTITY SECTION */}
        <div className="flex gap-3">
          <div className="flex items-center gap-4 mt-6 border-1 border-[#9F9D94] w-80 h-12 rounded-xl justify-between px-15">
            {/* Minus Button */}
            <button onClick={decrease} className="text-[30px]">
              -
            </button>

            {/* Quantity */}
            <span className="text-[25px]">{qty}</span>

            {/* Plus Button */}
            <button onClick={increase} className="text-[30px]">
              +
            </button>
          </div>
          <div>
            <button className=" items-center gap-4 mt-6 bg-[#3A643B] text-white w-80 h-12 rounded-xl justify-between px-15">
              Add to Cart
            </button>
          </div>
        </div>
        {/* <p className="text-[18px] px-3 pt-10 pr-20 leading-8 text-justify">
          Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic marvel
          filled to the brim with revitalizing herbs and essential oils like
          Eucalyptus oil, Triphala, Balchhad and Bhringraj. These Ayurvedic
          ingredients when fused together make a potent dollop that nourishes
          dry and frizzy hair making it soft and bouncy! This spa treatment
          revitalizes the roots, promotes growth, provides shine, coats hair
          with a moisturizing layer and is the best stress reliever! 
          It's time
          to bring spa home and unwind.
        </p> */}
        <p className="text-[18px] leading-7  pt-10">
          Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic <br />{" "}
          marvel filled to the brim with revitalizing herbs and essential oils
          like Eucalyptus oil, Triphala, Balchhad and Bhringraj.
        </p>

        <p className="text-[18px] leading-7 mt-3">
          These Ayurvedic ingredients when fused together make a potent <br />
          dollop that nourishes dry and frizzy hair making it soft and bouncy!
        </p>

        <p className="text-[18px] leading-7 mt-3">
          This spa treatment revitalizes the roots, promotes growth, provides
          <br /> shine, coats hair with a moisturizing layer and is the best
          stress
          <br /> reliever!
        </p>

        <p className="text-[18px] leading-7 mt-3">
          It's time to bring spa home and unwind.
        </p>

        <div className="flex pt-10 gap-2">
          <img src="/ingredients.png" />
          <h2 className="text-[20px] font-bold">Product Highlights</h2>
        </div>
        <div className="grid grid-cols-4 pt-10 gap-8 pb-10 text-[14px] font-bold ">
          <div className="w-[149px] h-[204px] bg-[#FDEAD2] rounded-xl">
            <p className="pt-35 px-5">Helps with Dry, Frizzy Hair</p>
          </div>
          <div className="w-[149px] h-[204px] bg-[#FDEAD2] rounded-xl">
            <p className="pt-30 px-5">
              Relaxes the scalp, improves hair health
            </p>
          </div>

          <div className="w-[149px] h-[204px] bg-[#FDEAD2] rounded-xl">
            <p className="pt-30 px-5">Makes the hair smooth and shiny</p>
          </div>

          <div className="w-[149px] h-[204px] bg-[#FDEAD2] rounded-xl">
            <p className="pt-30 px-5">Reduces hairfall, repairs damaged hair</p>
          </div>
        </div>
        <div className="flex pt-10 gap-2 justify-between text-center">
          <img src="/ingredients.png" />
          <h2 className="text-[20px] font-bold mr-60">Key Ingredients</h2>
          <p className="text-[#527A58] text-[16px] font-semibold ">
            View All Ingredients
          </p>
        </div>
        <div className="grid grid-cols-2 pt-8">
          {ingredients.map((items,index)=>(
             <div key={index} className="w-[293px] h-[94px] bg-[#FDEAD2] flex rounded-2xl items-center gap-2 px-2 mt-5">
            <img src={items.img} />
            <div>
              <p className="text-[18px] font-bold">{items.name}</p>
              <p>{items.description}</p>
            </div>
            <FaAngleRight />
          </div>

          )

          )}
{/*          

          <div className="w-[293px] h-[94px] bg-[#FDEAD2] flex rounded-2xl items-center gap-2 px-2 ">
            <img src="shatavar.png" />
            <div>
              <p className="text-[18px] font-bold">Shatavar</p>
              <p>Naturally enhances brain and relieves pain</p>
            </div>
            <FaAngleRight />
          </div>

          <div className="w-[293px] h-[94px] bg-[#FDEAD2] flex rounded-2xl items-center gap-2 px-2 mt-5">
            <img src="shatavar.png" />
            <div>
              <p className="text-[18px] font-bold">Shatavar</p>
              <p>Naturally enhances brain and relieves pain</p>
            </div>
            <FaAngleRight />
          </div>

          <div className="w-[293px] h-[94px] bg-[#FDEAD2] flex rounded-2xl items-center gap-2 px-2 mt-5">
            <img src="shatavar.png" />
            <div>
              <p className="text-[18px] font-bold">Shatavar</p>
              <p>Naturally enhances brain and relieves pain</p>
            </div>
            <FaAngleRight />
          </div> */}
        </div>
        <h2 className="text-[20px] font-bold pt-10">How to use</h2>
        <div className="bg-[#FDEAD2] w-[633px] h-[130px] mt-5 mb-5 rounded-2xl ">
          <p className="text-[18px] p-5 ">
            Mix one or tow tablespoons of Herbal Child Care Malt with milk or
            100-200ml warm water and then consume twice a day or consult our
            Ayurvedic Expert to find the right Ayurvedic recipe for you.
          </p>
        </div>
        <h2 className="text-[20px] font-bold pt-10">General Instructions</h2>
        <div className="bg-[#FDEAD2] w-[633px] h-[130px] mt-5 mb-5 rounded-2xl ">
          <p className="text-[18px] p-5 ">
            Store in a cool and dry palce away from direct sunlight. Not
            advisable for diabetic patients
          </p>
        </div>
        <h2 className="text-[20px] font-bold pt-10">
          Commonly Asked Questions
        </h2>
        <div className="bg-[#FDEAD2] w-[633px] h-[130px] mt-5 mb-5 rounded-2xl ">
          <p className="text-[16px] font-bold px-12 pt-2">
            Who should be using Amrutam Child Care Malt | Herbal Supplement for
            Child Care
          </p>
          <p className="text-[16px] px-12 pt-2">
            This product is ideal for growing babies and kids to nurture their
            health in a holistic manner{" "}
          </p>
        </div>

        <div className="bg-[#FDEAD2] w-[633px] h-[440px] mt-5 mb-5 rounded-2xl ">
          <p className="text-[16px] font-bold px-12 pt-5">
            Why choose Amrutam Child Care Malt | Herbal Supplement for Child
            Care
          </p>
          <p className="text-[16px] px-12 pt-3">
            Amrutam's Child Care Malt helps improve immunity and is useful in
            enhancing vitality<br/> and vigor in children.<br/>. This 100% natural
            Ayurvedic jam is extremely effective in fighting chronic diseases.<br/>
            Giving your little one Amrutam's Child Care Malt daily will help
            them Improve their <br/>appetite and digestion.<br/> It is useful in treating
            anemia, general debility and maintaining a healthy weight.<br/> 100%
            Natural and Ayurvedic <br/>PETA certified cruelty-free<br/> Hand-picked and
            ethically sourced ingredients<br/> AYUSH certified and US FDA approved
          </p>
        </div>
         <h2 className="text-[20px] font-bold pt-10">
          Trust the Voice
        </h2>
        <div className='w-[600px] mb-20 '>
  <video 
    src="yourvideo.mp4" 
    controls 
    className="w-full rounded-xl"
  />
</div>
      </div>
    </div>
  );
}

export default AddCart;
