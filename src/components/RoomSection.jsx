const rooms = [
  {
    id: 1,
    name: "Junior Suite",
    price: "150$ / NIGHT",
    image: "/images/juniorsuite.jpg",
  },
  {
    id: 2,
    name: "Family Room",
    price: "200$ / NIGHT",
    image: "/images/familyroompartone.jpg",
    details: true,
  },
  {
    id: 3,
    name: "Double Room",
    price: "250$ / NIGHT",
    image: "/images/doubleroompart3.jpg",
  },
  {
    id: 4,
    name: "Deluxe Room",
    price: "300$ / NIGHT",
    image: "/images/deluxeroom.jpg",
    wide: true,
  },
  {
    id: 5,
    name: "Superior Room",
    price: "350$ / NIGHT",
    image: "/images/superiorroom.jpg",
  },
];

const RoomCard = ({ room }) => {
  return (
    <div
      className={`relative group overflow-hidden ${
        room.wide ? "lg:col-span-2" : ""
      }`}
    >
      {/* Image */}
      <img
        src={room.image}
        alt={room.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Booking Tag */}
      <div className="absolute top-6 right-6 border border-white/60 px-3 py-1 text-xs tracking-widest text-white rotate-90 origin-right">
        BOOKING
      </div>

      {/* Text Content */}
      <div className="absolute bottom-6 left-6 right-6 text-white">
        <p className="text-xs tracking-widest mb-1">{room.price}</p>
        <h3 className="text-3xl font-serif">{room.name}</h3>

        {room.details && (
          <div className="flex justify-between items-center mt-4 text-sm tracking-wider opacity-90">
            <span>🛏 🛁 🪑 📶</span>
            <span>DETAILS →</span>
          </div>
        )}
      </div>
    </div>
  );
};

const RoomsSection = () => {
  return (
    <section className="bg-[#f8f6f2] py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <p className="text-sm tracking-[0.3em] text-gray-500 mb-2">
          THE CAPPA LUXURY HOTEL
        </p>
        <h2 className="text-5xl font-serif mb-16">
          Rooms & Suites
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default RoomsSection;
