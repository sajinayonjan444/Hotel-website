import React from 'react'

const DiscoverBlock =({tag ,title, description, image, reverse=false,})=>{
    return(
         <div className='grid grid-cols-1 lg:grid-cols-2'>
            <div className={`${reverse? "lg:order-2":""}`}>
                <img src ={image} alt={title} className='w-full h-full object-cover min-h-[500px]'/>
            </div>
            {/*Content*/}
            <div className={`flex flex-col justify-center px-10 lg:px-24 py-24 bg-[#faf7f2] ${
                reverse? "lg:order-1":""
            }`}>
                <span className='text-sm tracking-[0.35em] text-gray-500 '>
                    {tag}
                </span>
                <h2 className='text-4xl lg:text-5xl font-serif mb-6'>
                    {title}
                </h2>
                <p className='text-gray-600 leading-7 mb-10 max-w-lg'>
                    {description}
                </p>
                <button className='w-fit bg-[#b4946a] text-white px-8 py-3 tracking-widest text-sm hover:bg-[#a3835] transition'>
                    LEARN MORE

                </button>

            </div>


         </div>
        
        
    )
}
const DiscoverSection = () => {
  return (
    <section className="bg-white py-24">
        <div className='max-w-7xl mx-auto px-6'>
            <DiscoverBlock
                tag="DISCOVER"
                title="The Restaurant"
                image="/images/juniorsuite.jpg"
                description="Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristide duru the ivite dianne onen nivami acsestion augue artine."/>
            <DiscoverBlock
                tag="EXPERIENCES"
                title="Spa Center"
                image="/images/spa.jpg"
                reverse
                description="Spa center inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristide duru the ivite dianne onen nivami acsestion augue artine."
            />

            <DiscoverBlock
                tag="MODERN"
                title="Fitness Center"
                image="/images/superiorroom.jpg"
                description="Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristide duru the ivite dianne onen nivami acsestion augue artine."
            />
        </div>

    </section>
  )
}

export default DiscoverSection