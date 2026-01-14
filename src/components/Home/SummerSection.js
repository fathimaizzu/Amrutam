import React from "react";
import { FaStar } from "react-icons/fa";
import { GoArrowRight } from "react-icons/go";
import { FaSquarePlus } from "react-icons/fa6";

function SummerSection() {
  // Category data
  const categories = [
    { icon: "/All.png", label: "All" },
    { icon: "/hair.png", label: "Hair" },
    { icon: "/skin.png", label: "Skin" },
    { icon: "/digestion.png", label: "Digestion" },
    { icon: "/bones.png", label: "Bones" },
    { icon: "/immunity.png", label: "Immunity" },
    { icon: "/more.png", label: "More", iconSize: "size-[10px]" }
  ];

  // Product data
  const products = [
    {
      image: "/spa.png",
      title: "Amrutam Kuntal care Hair Spa | Do- it yourself Hair Treatment",
      price: "₹649.00",
      volume: "200ml",
      rating: 5,
      reviews: 52
    },
    {
      image: "/shampoo.png",
      title: "Amrutam Kuntal care Hair Spa | Do- it yourself Hair Treatment",
      price: "₹649.00",
      volume: "200ml",
      rating: 5,
      reviews: 52
    },
    {
      image: "/malt.png",
      title: "Amrutam Kuntal care Hair Spa | Do- it yourself Hair Treatment",
      price: "₹649.00",
      volume: "200ml",
      rating: 5,
      reviews: 52
    }
  ];

  const collections = [
    { title: "Summer Collection", products: products },
    { title: "Summer Collection", products: products }
  ];

  return (
    <div className="bg-[#FFF7E2] py-25 min-h-screen px-[80px]">
      {/* Categories Section */}
      <div className="flex justify-center gap-10">
        {categories.map((category, index) => (
          <div key={index}>
            <div className="bg-white rounded-[100%] w-[60px] h-[60px] flex justify-center items-center">
              <div className="bg-[#C2CAAF] rounded-[100%] w-[40px] h-[40px] flex justify-center items-center">
                <img 
                  src={category.icon} 
                  className={category.iconSize || "size-[24px]"} 
                  alt={category.label}
                />
              </div>
            </div>
            <p className="text-center">{category.label}</p>
          </div>
        ))}
      </div>

      {/* Collections Section */}
      {collections.map((collection, collectionIndex) => (
        <div key={collectionIndex}>
          <div className="text-[20px] font-medium mt-12">
            {collection.title}
          </div>
          <div className="grid grid-cols-4 gap-90 bg-[#FFF7E2]">
            {collection.products.map((product, productIndex) => (
              <div key={productIndex} className="w-[359px] pt-12">
                <img src={product.image} alt={product.title} />
                <p className="text-[16px] font-medium text-black px-5 text-center pt-3">
                  {product.title}
                </p>
                <p className="px-30 leading-10">
                  {product.price} * {product.volume}
                </p>
                <div className="flex items-center px-28 gap-3">
                  <p className="flex text-amber-400">
                    {[...Array(product.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </p>
                  <p>({product.reviews})</p>
                  <p className="px-10 text-[20px] text-[#3A643B]">
                    <FaSquarePlus />
                  </p>
                </div>
              </div>
            ))}

            {/* Arrow Button */}
            <div className="bg-white flex items-center px-7 mt-50 rounded-[100%] w-[80px] h-[80px]">
              <p className="text-[25px]">
                <GoArrowRight />
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummerSection;
