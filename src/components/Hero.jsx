
import nightbridge from "../assets/images/nightbridge.png";

import DateInput from "./DateInput";
import SelectInput from "./SelectInput";
import { useState } from "react";

const Hero = () => {
    const [rooms, setRooms] = useState("1 Room");
    const [adult, setAdult] = useState("1 Adult");
    const [children, setChildren] = useState("0 Children");
  return (
    <div className="relative h-screen flex flex-col justify-between">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${nightbridge})` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-white">
        <h1 className="text-5xl lg:text-8xl font-serif text-center uppercase mb-8">
          The Perfect Base <br /> For you
        </h1>
      </div>

      {/* Booking Bar */}
      <div className="absolute bottom-0 left-1/2 w-[95%] max-w-6xl 
        -translate-x-1/2 -translate-y-1/2 bg-white shadow-xl z-20">
        <div className="grid grid-cols-1 md:grid-cols-5 items-center">

          <DateInput label="Check in" />
          <DateInput label="Check out" />
          <SelectInput
            value={adult}
            onChange={setAdult}
            options={[
              "1 Adult",
              "2 Adults",
              "3 Adults",
              "4 Adults",
              "5 Adults",
            ]}
          />

          <SelectInput
            value={children}
            onChange={setChildren}
            options={[
              "0 Children",
              "1 Child",
              "2 Children",
              "3 Children",
            ]}
          />
          <SelectInput
            value={rooms}
            onChange={setRooms}
            options={[
              "1 Room",
              "2 Rooms", 
              "3 Rooms",
              "4 Rooms",
              "5 Rooms",]}
          />

        </div>
      </div>
    </div>
  );
};
const Select = ({ label }) => (
  <div className="flex items-center justify-between px-6 py-4 border-r cursor-pointer hover:bg-gray-50 transition">
    <span className="text-gray-800 text-lg">{label}</span>
    <span className="text-gray-400">⌄</span>
  </div>
);


export default Hero;
