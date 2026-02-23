import React from 'react'
import { FaInstagram, FaTwitter, FaYoutube, FaFacebookF, FaPinterestP, FaPhoneAlt,FaGlobe} from "react-icons/fa";


const Footer = () => {
  return (

    <div className='bg-[#1f1f1f] text-gray-400 w-full  '>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-16 px-16 py-16'>
        
            {/*About Hotel*/}
            <div>
                <h3 className='text-white text-4xl font-serif mb-6'>About Hotel</h3>
                <p className='leading-relaxed text-xl mb-8'>
                    Welcome to the best hotel.
                    Hotel elementum sesue the aucan vestibulum aliquam justo
                    in sapien rutrum volutpat.
                </p>
            </div>

            {/*Explore*/}
            <div>
                <h3 className='text-white text-4xl font-serif mb-6'>Explore</h3>
                <ul className='space-y-3 text-xl'>
                    {[
                        "Home",
                        "Rooms & Suites",
                        "Restaurant",
                        "Spa & Wellness",
                        "About HOtel",
                        "Contact"
                    ].map((item)=>(
                        <li 
                           key={item}
                        >
                            {item}
                        </li>
                    ))}
                </ul>
                
            </div>
            {/*Contact*/}
            <div>
                <h3 className='text-white text-4xl font-serif mb-6'>Contact</h3>
                <p className='text-xl leading-relaxed mb-4'>
                    1616 Broadway NY, New York 10001<br/>
                    United States of America 
                    
                </p>
                <div className='flex items-center gap-3 text-white text-xl mb-4'>
                    <FaPhoneAlt className="text-[#b48b5a]" />
                    <span className="tracking-widest">855 100 4444</span>

                </div>
                <a
                    href="mailto:info@luxuryhotel.com"
                    className="inline-block text-xl text-white border-b border-[#b48b5a] mb-6"
                >
                    info@luxuryhotel.com
                </a>
                {/*Social Icons */}
                <div className="flex gap-5 text-white mt-6 text-xl">
                    <FaInstagram className="hover:text-[#b48b5a] cursor-pointer"/>
                    <FaTwitter className="hover:text-[#b48b5a] cursor-pointer"/>
                    <FaYoutube className="hover:text-[#b48b5a] cursor-pointer"/>
                    <FaFacebookF className="hover:text-[#b48b5a] cursor-pointer "/>
                    <FaPinterestP className="hover:text-[#b48b5a] cursor-pointer"/>

                </div>
            </div>

            


            
        </div>  
    </div>
    
  )
}

export default Footer
