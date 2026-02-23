import { CheckIcon, XMarkIcon, PhoneIcon } from "@heroicons/react/24/outline";

const ServiceCard = ({ image, title, price, unit }) => {
  return (
    <div className="bg-[#f9f6ef] shadow-lg">
      <img
        src={image}
        alt={title}
        className="w-full h-60 object-cover"
      />

      <div className="p-8">
        <h3 className="text-2xl font-serif mb-3">{title}</h3>

        <div className="flex items-end gap-1 mb-6">
          <span className="text-4xl text-[#b28a56] font-serif">
            ${price}
          </span>
          <span className="text-sm text-gray-600">/ {unit}</span>
        </div>

        <ul className="space-y-4 text-gray-700">
          <li className="flex items-center gap-3">
            <CheckIcon className="h-5 w-5 text-[#b28a56]" />
            Hotel ut nisan the duru
          </li>
          <li className="flex items-center gap-3">
            <CheckIcon className="h-5 w-5 text-[#b28a56]" />
            Orci miss natoque vasa ince
          </li>
          <li className="flex items-center gap-3">
            <XMarkIcon className="h-5 w-5 text-gray-500" />
            Clean sorem ipsum morbin
          </li>
        </ul>
      </div>
    </div>
  );
};

const ExtraServices = () => {
  return (
    <section className="bg-[#1c1c1c] py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-16">

        {/* LEFT CONTENT */}
        <div className="text-white">
          <span className="text-sm tracking-widest text-[#b28a56] uppercase">
            Best Prices
          </span>

          <h2 className="text-5xl font-serif mt-4 mb-8">
            Extra Services
          </h2>

          <p className="text-gray-300 mb-6 leading-relaxed text-xl">
            The best prices for your relaxing vacation. The utanislen
            quam nestibulum ac quame odion elementum sceisue the aucan.
          </p>

          <p className="text-gray-400 mb-10 leading-relaxed text-xl">
            Orci varius natoque penatibus et magnis disney parturient
            monte nascete ridiculus mus nellen etesque habitant morbine.
          </p>

          <div className="flex items-center gap-4 text-[#b28a56]">
            <PhoneIcon className="h-6 w-6" />
            <span className="text-lg">855 100 4444</span>
          </div>
        </div>

        {/* SERVICE CARDS */}
        <ServiceCard
          image="/images/experience.jpg"
          title="Room cleaning"
          price="50"
          unit="month"
        />

        <ServiceCard
          image="/images/experience2.jpg"
          title="Drinks included"
          price="30"
          unit="daily"
        />
      </div>
    </section>
  );
};

export default ExtraServices;
