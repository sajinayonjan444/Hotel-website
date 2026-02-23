import { StarIcon } from "@heroicons/react/24/solid";


const MainSection = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">

        {/* LEFT CONTENT */}
        <div className="flex-1">

          {/* STARS */}
          <div className="flex gap-1 text-[#c9a24d] mb-3">
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} className="w-5 h-5" />
            ))}
          </div>

          <span className="block text-xl tracking-[4px] text-gray-400 mb-4">
            THE CAPPA LUXURY HOTEL
          </span>

          <h1 className="font-serif text-5xl lg:text-6xl font-medium text-gray-900 mb-6">
            Enjoy a Luxury <br /> Experience
          </h1>

          <p className="text-gray-600 leading-8 mb-5 text-xl">
            Welcome to the best five-star deluxe hotel in New York. Hotel
            elementum sesue the aucan vestibulum aliquam justo in sapien rutrum
            volutpat. Donec in quis the pellentesque velit.
          </p>

          <p className="text-gray-600 leading-8 mb-8 text-xl">
            Hotel ut nisl quam nestibulum ac quam nec odio elementum sceisue
            the aucan ligula. Orci varius natoque penatibus et magnis dis
            parturient monte nascete ridiculus mus.
          </p>

          <div>
            <span className="block text-xl text-gray-400">
              Reservation
            </span>
            <strong className="text-2xl text-[#c9a24d]">
              855 100 4444
            </strong>
          </div>
        </div>

       {/* RIGHT IMAGES */}
{/* RIGHT IMAGES */}
<div className="flex-1 flex gap-12 items-start">
  {/* Left image (pushed down) */}
  <img
    src="/images/diningroom.jpeg"
    alt="Hotel Dining"
    className="w-1/2 mt-24 rounded-sm"
  />

  {/* Right image (starts higher) */}
  <img
    src="/images/room.jpeg"
    alt="Luxury Room"
    className="w-1/2 rounded-sm"
  />
</div>



      </div>
    </section>
  );
};

export default MainSection;
