import React, { useState } from "react";
import { FaPhoneVolume } from "react-icons/fa6";
import DateInput from "./DateInput";
import SelectInput from "./SelectInput";

const FormSection = () => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adult, setAdult] = useState("1 Adult");
  const [children, setChildren] = useState("0 Children");

  const handleSubmit = () => {
    console.log({
      checkIn,
      checkOut,
      adult,
      children,
    });

    alert("Check console for booking data");
  };

  return (
    <section
      className="relative min-h-[90vh] bg-cover flex items-center"
      style={{ backgroundImage: "url('/images/familyroompartone.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 text-white">

          {/* LEFT CONTENT */}
          <div>
            <div className="text-[#c9a96a] text-4xl mb-6">
              ★ ★ ★ ★ ★
            </div>

            <p className="text-gray-200 leading-relaxed text-3xl">
              Each of our guest rooms feature a private bath, wi-fi,
              cable television and include full breakfast.
            </p>

            <div className="flex items-center gap-6 mt-10">
              <div className="text-6xl text-[#c9a96a]">
                <FaPhoneVolume />
              </div>
              <div className="text-2xl">
                <p>Reservation</p>
                <p className="font-semibold">+1 (555) 123-4567</p>
              </div>
            </div>

            <p className="mt-6 text-2xl">
              Call us, it’s toll free.
            </p>
          </div>

          {/* RIGHT FORM */}
          <div className="bg-[#faf7f2] p-10 max-w-md shadow-xl text-black">
            <p className="tracking-[0.3em] text-sm text-gray-500 mb-2">
              ROOMS & SUITES
            </p>

            <h2 className="text-3xl font-serif mb-8">
              Hotel Booking Form
            </h2>

            <div className="space-y-6">
              <DateInput
                label="Check in"
                value={checkIn}
                onChange={setCheckIn}
              />

              <DateInput
                label="Check out"
                value={checkOut}
                onChange={setCheckOut}
              />

              <div className="grid grid-cols-2 gap-6">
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
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-[#b18b5e] text-white py-5 tracking-widest hover:bg-[#9e7b52] transition"
              >
                CHECK AVAILABILITY
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FormSection;