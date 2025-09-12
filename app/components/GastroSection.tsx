"use client"

export default function GastroSection() {
  const Img = ({ link }: { link: string }) => (<div className={`md:w-[50%] w-full`}>
    <img src={link} alt="" className={`md:w-[570px] w-[370px] md:h-[480px] h-[280px]`} />
  </div>)


  const TextContent = (props: { title: string; desc: string }) => (
    <div className={`md:w-[50%] w-full  md:mt-0 mt-4`}>
      <p className={`md:text-[35px] text-[25px] font-semibold md:w-[80%] w-full`} style={{ lineHeight: 1.2 }}>
        {props.title}
      </p>
      <p className={`mt-3 text-[#424153] text-[16px] text-justify`}>
        {props.desc}
      </p>
    </div>
  )
  const Section = (props: { imgFirst?: boolean; title: string; desc: string; img: string }) => (
    <div className={`flex flex-col items-center justify-between space-x-0 md:space-x-10 md:flex-row text-black px-10 mb-[50px] w-full `}
    >
      {props.imgFirst ?
        <Img link={props.img} /> : <TextContent title={props.title} desc={props.desc} />
      }

      {!props.imgFirst ?
        <Img link={props.img} /> : <TextContent title={props.title} desc={props.desc} />
      }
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