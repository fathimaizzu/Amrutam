import React from 'react'

function CartProduct() {
    const products=[
        {icon:"/All.png",label:"All"},
        {icon:"/hair.png",label:"Hair"},
         {icon:"/skin.png",label:"Skin"}, 
         {icon:"/digestion.png",label:"Digestion"},
          {icon:"/bones.png",label:"Bones"},
           {icon:"/immunity.png",label:"Immunity"},
            {icon:"/more.png",label:"More",iconSize: "size-[10px]"}

    
]

    
  return (
    <div className='bg-[#FFF7E2]'>
         <div className="flex justify-center gap-10 pt-10 py-20">
        {products.map((products, index) => (
          <div key={index}>
            <div className="bg-white rounded-[100%] w-[60px] h-[60px] flex justify-center items-center">
              <div className="bg-[#C2CAAF] rounded-[100%] w-[40px] h-[40px] flex justify-center items-center">
                <img 
                  src={products.icon} 
                  className={products.iconSize || "size-[24px]"} 
                  alt={products.label}
                />
              </div>
            </div>
            <p className="text-center">{products.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CartProduct