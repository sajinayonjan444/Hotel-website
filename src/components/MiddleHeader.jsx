import React from 'react'

const MiddleHeader = ({title}) => {
  return (
    <section className='relative min-h-[50vh] bg-cover flex items-center 'style={{backgroundImage:"url('/images/about.jpg')"}}>
        <div className='absolute inset-0 bg-black/50'></div>
        <div className='relative z-10 max-w-7xl mx-auto px-6 w-full'>

            <h1 className='text-2xl text-white font-bold'>Luxury Hotel</h1>
            <h2 className='text-6xl text-white font-bold py-7'>{title}</h2>
        </div>
     </section>
   )


}

export default MiddleHeader