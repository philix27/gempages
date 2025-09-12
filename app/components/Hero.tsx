"use client";

export default function HeroSection() {

  const Section = (props: { title: string; subtitle: string; img: string; alt?: string }) => (
    <div className="flex space-x-2 items-center md:flex-row flex-col w-[70%] md:w-full mt-5 md:mt-0">
      <img src={props.img} alt="Real Food" className=" h-[60px] w-[65px]" />
      <div className="text-center md:text-left">
        <h3 className="font-bold text-[20px] text-[#161723]">{props.title}</h3>

        <p className="text-[16px] text-[#424153] font-normal ">{props.subtitle}</p>
      </div>
    </div>
  )


  return (
    <div className="w-full flex items-center justify-center ">
      <div className="max-w-[1240px] pb-[50px] text-black px-4 md:px-10">
        <div className="flex items-center justify-center text-center md:mt-[50px] mt-[20px]">
          <h1 className="md:text-[40px] text-[30px] font-bold mt-10">What makes us different</h1>
        </div>
        <div className="flex items-center justify-center text-center mb-[30px]">
          <h1 className="md:text-[40px] text-[30px] font-bold px-2">makes them stronger</h1>
        </div>

        <div className="md:flex md:items-center md:justify-between mt-4 md:flex space-x-5">
          <div className="flex flex-col items-center md:items-start space-y-8 w-[370px]">
            <Section
              img="/1.png"
              title="Real Food"
              subtitle=" Wholesome recipes for dogs with real 
                meat and veggies." />
            <Section
              img="/2.png"
              title="Premium Ingredient"
              subtitle="Elevating pet care with unmatched 
                safety and quality." />
          </div>

          <div className="flex justify-center mt-4 md:mt-0">
            <img
              src="/b.png"
              alt="Dog's Meal"
              className="w-[250px] md:w-[350px]"
            />
          </div>

          <div className="flex flex-col items-center md:items-start space-y-8 w-[370px]">
            <Section
              img="/3.png"
              alt="Made Fresh"
              title="Made Fresh"
              subtitle="We prioritize maintaining the integrity 
                of whole foods and nutrition." />
            <Section
              img="/4.png"
              alt="Vet Developed"
              title="Vet Developed"
              subtitle="We raise the bar for dog nutrition, 
                surpassing industry expectations." />

          </div>
        </div>


        <div className="flex items-center justify-center mt-10">
          <button className="px-6 md:px-24 py-3 rounded-[6px] text-white bg-[#EE6F4B] hover:bg[#FD5A2CFF]">
            {`Get your dog's healthy meal today!`}
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:justify-center items-center space-y-2 md:space-y-0 md:space-x-2 mt-3">
          <img src="/5a.png" alt="Guarantee Icon" className="w-[20px]" />
          <h3 className="text-xs text-center md:text-left">
            30-day money back guarantee
          </h3>
          <img src="/5.png" alt="Guarantee Badge" className="w-[250px]" />
        </div>
      </div>
    </div>
  );
}
