import React from 'react'
import {
  TruckIcon,
  BuildingStorefrontIcon,
  HomeIcon,
  WifiIcon,
  CakeIcon,
} from "@heroicons/react/24/outline";
const services =[
    {
        title:"Pick Up and Drop",
        desc:"We'll pick you up from the airport while you comfy on your ride, mus nellent  esque habitant",
        icon: TruckIcon,
    },
    {
        title:"Parking Space",
        desc:"Fusce tincidunt nis ace park norttito sit amet space, mus nellent esque habitant",
        icon: BuildingStorefrontIcon,
    },
    {
        title:"Room Service",
        desc:"Room tincidunt nis ace park norttito sit amet space, mus nellent esque habitant.",
        icon: HomeIcon,
    },
    {
        title:"Swimming Pool",
        desc:"Swimming pool tincidunt nis ace park norttito sit amet space, mus nellent esque habitant.",
        icon: WifiIcon,
    },
    {
        title:"Fibre Internet",
        desc:" Wifi tincidunt nis ace park norttito sit amet space, mus nellent esque habitant",
        icon: CakeIcon,
    },
    {
        title:"Breakfast",
        desc:"Eat tincidunt nisa ace park norttito sit ame space, mus nellent esque habitant ",
        icon: CakeIcon,
    }

]

const HotelFacilities = () => {
  return (
    <section className='bg-white py-24'>
        <div className="max-w-7xl mx-auto px-6">
            <p className='text-xl tracking-[0.3rem] text-gray-400 mb-4'>
                OUR SERVICES
                
            </p>
            <h2 className='text-5xl font-serif mb-16'>
                Hotel Facilities
            </h2>
            {/*Cards*/}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
                {
                    services.map((item,index)=>(
                        <div key={index} className='border border-gray-100 p-15 hover:shadow-xl transition'>
                            <item.icon className='h-15 w-15 text-[#b38a5c] mb-6'/>
                            <h3 className='text-3xl font-serif mb-4'>
                                {item.title}
                            </h3>
                            <p className='text-gray-500 leading-relaxed text-xl'>
                                {item.desc}
                            </p>
                        </div>
                    ))
                }
            </div>


        </div>

    </section>
  )
}

export default HotelFacilities