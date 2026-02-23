import React from 'react'

const ContactForm = () => {
  return (
     <section className="bg-white py-16 px-6 md:px-20 font-serif">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Column: Info */}
        <div className="space-y-8 text-gray-600">
          <div>
            <h2 className="text-3xl text-gray-800 mb-4 uppercase tracking-widest">
              The Cappa Luxury Hotel
            </h2>
            <p className="leading-relaxed">
              Hotel ut nisi quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. 
              Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus 
              nellentesque habitant morbine.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-2xl">📞</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">Reservation</p>
                <p className="text-xl text-[#aa8453]">855 100 4444</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-2xl">✉️</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">Email Info</p>
                <p className="text-lg">info@luxuryhotel.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-2xl">📍</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">Address</p>
                <p className="text-lg">
                  1616 Broadway NY, New York 10001<br />
                  United States of America
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div>
          <h3 className="text-2xl text-gray-800 mb-8 tracking-wide">Get in touch</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="Your Name *" 
                className="w-full border-b border-gray-200 py-3 focus:border-[#aa8453] outline-none transition-colors"
              />
              <input 
                type="email" 
                placeholder="Your Email *" 
                className="w-full border-b border-gray-200 py-3 focus:border-[#aa8453] outline-none transition-colors"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input 
                type="text" 
                placeholder="Your Number *" 
                className="w-full border-b border-gray-200 py-3 focus:border-[#aa8453] outline-none transition-colors"
              />
              <input 
                type="text" 
                placeholder="Subject *" 
                className="w-full border-b border-gray-200 py-3 focus:border-[#aa8453] outline-none transition-colors"
              />
            </div>
            <textarea 
              placeholder="Message *" 
              rows="4"
              className="w-full border-b border-gray-200 py-3 focus:border-[#aa8453] outline-none transition-colors resize-none"
            ></textarea>
            
            <button 
              type="submit" 
              className="bg-[#aa8453] text-white px-10 py-4 text-sm tracking-[0.2em] hover:bg-[#967448] transition-colors"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}

export default ContactForm