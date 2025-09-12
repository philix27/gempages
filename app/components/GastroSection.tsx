"use client"

import { style } from "framer-motion/client";

export default function GastroSection() {
  const Section = (props: { imgFirst?: boolean; title: string; desc: string; img: string }) => (
    // <div className={`grid grid-cols-1 md:grid-cols-[50%_50%] gap-x-6 text-black px-10 mb-[50px]`}
    <div className={`flex items-center justify-between space-x-10 flex-row text-black px-10 mb-[50px] w-full`}
    >
      {props.imgFirst ?
        <div className={`w-[50%]`}>
          <img src={props.img} alt="" className={`w-[570px] h-[480px]`} />
        </div> :
        <div className={`w-[50%]`}>
          <p className={`text-[35px] font-semibold w-[80%]`} style={{ lineHeight: 1.2 }}>
            {props.title}
          </p>
          <p className={`mt-3 text-[#424153] text-[16px]`}>
            {props.desc}
          </p>
        </div>
      }

      {!props.imgFirst ? <div className={`w-[50%]`}>
        <img src={props.img} alt="" className={`w-[570px] h-[480px]`} />
      </div> :

        <div className={`w-[50%]`}>
          <p className={`text-[35px] font-semibold w-[80%]`} style={{ lineHeight: 1.2 }}>
            {props.title}
          </p>
          <p className={`mt-3 text-[#424153] text-[16px]`}>
            {props.desc}
          </p>
        </div>}
    </div>
  )

  return (
    <div className="w-full flex items-center justify-center ">
      <div className={`max-w-[1240px] py-[50px]`} >
        <Section
          imgFirst
          img={"/dog.png"}
          title={"Improve overall gastrointestinal health for better nutrient absorption"}
          desc={`Through rigorous scientific studies and consultations with
        veterinarians, we have created a breakthrough formula exclusively
        tailored to combat the health challenges prevalent in dogs. A staggering
        91% of our customers have reported significant improvements in their
        dogs' health after incorporating our product into their diet.`}
        />
        <Section
          img={"/image.png"}
          title={"Prebiotics nourish the beneficial gut bacteria, supporting digestive health"}
          desc={`Our dog food formula contains carefully selected prebiotics that work
          in harmony with the gut microbiota, providing the necessary nutrients
          for the growth and maintenance of beneficial bacteria, ultimately
          supporting digestive health.`}
        />

      </div>
    </div>
  );
}