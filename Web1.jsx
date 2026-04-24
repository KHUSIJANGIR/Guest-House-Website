import { useEffect, useState } from "react";

import villa1 from "./villa1.jpg";
import villa6 from "./villa6.jpg";
import large1 from "./large 1.jpg";
import small1 from "./small (1).jpg";
import room1 from "./room1.jpg";
import susuniaHills from "./susunia hills.jpg";
import garhpanchkot from "./garhpanchkot.jpg";
import barantiDam from "./baranti dam.jpg";
import barantiHills from "./baranti hills.jpg";
import mithonDam from "./mithonDam.webp";
import panchetDam from "./panchet dam.avif";

const rooms = [
  {
    title: "Cozy Haven Room",
    image: large1,
    description:
      "Escape to comfort in our Cozy Haven Room, a snug retreat designed for intimate relaxation.",
    price: "Rs. 1000/night",
  },
  {
    title: "Spacious Serenity Suite",
    image: small1,
    description:
      "Indulge in luxury and ample space in our Spacious Serenity Suite, where tranquility meets roomy elegance.",
    price: "Rs. 1500/night",
  },
  {
    title: "Royal Comfort Room",
    image: room1,
    description:
      "Enjoy a refined stay in our Royal Comfort Room, crafted for guests who love spacious warmth and restful comfort.",
    price: "Rs. 1700/night",
  },
];

const services = [
  { icon: "fa-shield-halved", label: "High Class Security" },
  { icon: "fa-clock", label: "24 Hours Room Service" },
  { icon: "fa-utensils", label: "Restaurant" },
  { icon: "fa-map-location-dot", label: "Tourist Guide Support" },
  { icon: "fa-calendar-check", label: "Flexible Booking Options" },
  { icon: "fa-spa", label: "Wellness & Recreation" },
];

const attractions = [
  { image: susuniaHills, name: "Susunia Hills" },
  { image: garhpanchkot, name: "Garhpanchkot" },
  { image: barantiDam, name: "Baranti Dam" },
  { image: barantiHills, name: "Baranti Hills" },
  { image: mithonDam, name: "Maithon Dam" },
  { image: panchetDam, name: "Panchet Dam" },
];

const stats = [
  { value: "100+", label: "Bookings Completed" },
  { value: "150+", label: "Happy Customers" },
  { value: "50+", label: "Luxury Rooms" },
  { value: "24/7", label: "Customer Support" },
];

export default function Web1() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [guests, setGuests] = useState(1);
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const revealClass = (id) =>
    visibleSections.has(id)
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-[70px]";

  return (
    <div className="bg-gray-50 font-[Poppins,sans-serif]">
      <nav
        className={`fixed z-50 w-full transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
          <h1
            className={`text-2xl font-extrabold transition-colors duration-300 ${
              isScrolled ? "text-pink-500" : "text-white"
            }`}
            style={!isScrolled ? { textShadow: "0 2px 6px rgba(0,0,0,0.75)" } : undefined}
          >
            Kingsukh
          </h1>

          <ul
            className={`hidden gap-8 font-bold md:flex ${
              isScrolled ? "text-pink-500" : "text-white"
            }`}
            style={!isScrolled ? { textShadow: "0 1px 3px rgba(0,0,0,0.7)" } : undefined}
          >
            {[
              { href: "#", label: "Home" },
              { href: "/about", label: "About" },
              { href: "#rooms", label: "Rooms" },
              { href: "#services", label: "Services" },
              { href: "#gallery", label: "Gallery" },
              { href: "#contact", label: "Contact" },
            ].map((item) => (
              <li key={item.label} className="group relative">
                <a href={item.href} className="tracking-wide transition-colors duration-300">
                  {item.label}
                </a>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-pink-500 transition-all group-hover:w-full" />
              </li>
            ))}
          </ul>

          <button className="rounded-lg bg-pink-500 px-6 py-3 text-white shadow-md transition duration-300 hover:scale-105 hover:bg-pink-600">
            Book Now
          </button>
        </div>
      </nav>

      <section
        className="flex h-screen items-center justify-center bg-cover bg-center text-white"
        style={{ backgroundImage: `url(${villa1})` }}
      >
        <div className="rounded-xl bg-black/50 p-10 text-center">
          <h1 className="mb-4 text-5xl font-bold">Relax in Nature</h1>
          <p className="mb-6 text-lg">Peaceful stay experience at Kingsukh Guest House</p>
          <a
            href="#booking"
            className="rounded bg-pink-500 px-6 py-3 transition hover:bg-pink-600"
          >
            Explore Rooms
          </a>
        </div>
      </section>

      <section
        id="booking"
        data-reveal
        className={`py-20 transition-all duration-700 ${revealClass("booking")}`}
      >
        <h2 className="mb-10 text-center text-4xl font-bold text-pink-500">
          Check Room Availability
        </h2>

        <div className="mx-auto grid max-w-4xl gap-4 rounded-xl bg-white p-8 shadow md:grid-cols-4">
          <input type="date" className="rounded border p-3" />
          <input type="date" className="rounded border p-3" />

          <div className="flex items-center rounded border">
            <button onClick={() => setGuests((g) => Math.max(1, g - 1))} className="px-4 text-xl">
              -
            </button>
            <input
              value={guests}
              readOnly
              className="w-full text-center outline-none"
            />
            <button onClick={() => setGuests((g) => g + 1)} className="px-4 text-xl">
              +
            </button>
          </div>

          <button className="rounded bg-pink-500 text-white hover:bg-pink-600">Check</button>
        </div>
      </section>

      <section
        id="rooms"
        data-reveal
        className={`mx-auto max-w-7xl py-20 transition-all duration-700 ${revealClass("rooms")}`}
      >
        <h2 className="mb-12 text-center text-4xl font-bold text-pink-500">Our Rooms</h2>

        <div className="grid gap-8 md:grid-cols-3">
          {rooms.map((room) => (
            <div
              key={room.title}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:scale-105"
            >
              <img src={room.image} alt={room.title} className="h-56 w-full object-cover" />

              <div className="p-6">
                <h3 className="text-xl font-semibold">{room.title}</h3>
                <p className="mt-4 text-lg leading-9 text-gray-500">{room.description}</p>
                <p className="mt-6 text-2xl font-semibold text-gray-900">
                  <span className="text-lg font-semibold text-gray-500">Starting from</span>{" "}
                  {room.price}
                </p>
                <button className="mt-8 rounded-lg bg-pink-600 px-8 py-3 font-bold text-white transition hover:bg-pink-700">
                  BOOK NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="services"
        data-reveal
        className={`bg-gray-50 py-20 transition-all duration-700 ${revealClass("services")}`}
      >
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl shadow-lg md:max-w-xl">
            <img
              src={villa6}
              alt="Services"
              className="h-80 w-full object-cover transition duration-500 hover:scale-110 md:h-[420px]"
            />
          </div>

          <div>
            <p className="mb-2 text-lg font-semibold uppercase tracking-widest text-pink-500 md:text-xl">
              Services
            </p>
            <h2 className="mb-8 text-4xl font-bold text-gray-800">Strive Only For The Best</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.label}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm transition hover:bg-pink-50 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 transition group-hover:bg-pink-500">
                    <i
                      className={`fa-solid ${service.icon} text-xl text-pink-500 group-hover:text-white`}
                    />
                  </div>
                  <p className="text-lg font-semibold text-gray-800 transition group-hover:text-pink-500">
                    {service.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        data-reveal
        id="stats"
        className={`bg-gray-100 py-16 transition-all duration-700 ${revealClass("stats")}`}
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-white p-6 shadow transition duration-300 hover:shadow-lg"
              >
                <h2 className="text-4xl font-bold text-pink-500">{stat.value}</h2>
                <p className="mt-2 text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="gallery"
        data-reveal
        className={`py-20 transition-all duration-700 ${revealClass("gallery")}`}
      >
        <h2 className="mb-12 text-center text-4xl font-bold text-pink-500">
          Nearby Attractions
        </h2>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {attractions.map((item) => (
            <div key={item.name} className="overflow-hidden rounded-xl bg-white p-3 shadow-md">
              <img
                src={item.image}
                alt={item.name}
                className="h-72 w-full rounded-lg object-cover object-center transition hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        data-reveal
        className={`bg-gray-100 py-20 transition-all duration-700 ${revealClass("contact")}`}
      >
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center md:flex-row">
            <div className="z-10 w-full rounded-3xl bg-gradient-to-br from-pink-600 to-pink-600 p-10 text-white shadow-xl md:w-1/2">
              <h2 className="mb-8 text-2xl font-semibold">Contact Info</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <i className="fa-solid fa-location-dot mt-1 text-xl" />
                  <p>
                    Beside Barshal Water Tank,
                    <br />
                    Manpur, Barhanti,
                    <br />
                    West Bengal 723156
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-envelope text-xl" />
                  <p>kkghosh0099@gmail.com</p>
                </div>

                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-phone text-xl" />
                  <p>+91 9007062180</p>
                </div>
              </div>

              <div className="mt-10 flex gap-6 text-xl">
                <i className="fa-brands fa-facebook" />
                <i className="fa-brands fa-instagram" />
                <i className="fa-brands fa-x-twitter" />
                <i className="fa-brands fa-linkedin" />
              </div>
            </div>

            <div className="w-full rounded-3xl bg-white p-12 shadow-lg md:-ml-24 md:w-2/3">
              <h2 className="mb-8 text-2xl font-semibold text-pink-500">Send a Message</h2>

              <form className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="border-b border-gray-300 py-2 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="border-b border-gray-300 py-2 outline-none"
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="border-b border-gray-300 py-2 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Mobile Number"
                    className="border-b border-gray-300 py-2 outline-none"
                  />
                </div>

                <textarea
                  placeholder="Write your message here..."
                  className="h-24 w-full border-b border-gray-300 py-2 outline-none"
                />

                <button className="rounded-full bg-gradient-to-r from-pink-600 to-pink-600 px-8 py-3 text-white transition hover:scale-105">
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section
        data-reveal
        id="map"
        className={`bg-gray-200 py-16 transition-all duration-700 ${revealClass("map")}`}
      >
        <h2 className="mb-10 text-center text-4xl font-bold text-pink-500">Find Us On Map</h2>

        <div className="mx-auto max-w-6xl px-6">
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=Barhanti,West Bengal&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              className="transition duration-500 hover:scale-105"
              title="Kingsukh Guest House Map"
            />
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/919007062180"
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110"
      >
        <i className="fa-brands fa-whatsapp text-2xl" />
      </a>

      <footer className="bg-black py-16 text-gray-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
          <div>
            <h2 className="text-2xl font-semibold leading-snug text-white">
              Kingsukh <br /> Guest <br /> House
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-gray-400">
              Discover a world of comfort, luxury, and adventure as you explore our curated
              selection of hotels, making every moment of your getaway truly extraordinary.
            </p>
            <button className="mt-6 rounded-md bg-pink-500 px-6 py-3 text-white transition hover:bg-pink-600">
              BOOK NOW
            </button>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">QUICK LINKS</h3>
            <ul className="space-y-3 text-sm">
              <li className="cursor-pointer hover:text-pink-400">Browse Destinations</li>
              <li className="cursor-pointer hover:text-pink-400">Special Offers &amp; Packages</li>
              <li className="cursor-pointer hover:text-pink-400">Room Types &amp; Amenities</li>
              <li className="cursor-pointer hover:text-pink-400">Customer Reviews &amp; Ratings</li>
              <li className="cursor-pointer hover:text-pink-400">Travel Tips &amp; Guides</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">OUR SERVICES</h3>
            <ul className="space-y-3 text-sm">
              <li className="cursor-pointer hover:text-pink-400">Flexible Booking Options</li>
              <li className="cursor-pointer hover:text-pink-400">Wellness &amp; Recreation</li>
              <li className="cursor-pointer hover:text-pink-400">24 Hours Room Service</li>
              <li className="cursor-pointer hover:text-pink-400">Tourist Guide Support</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">CONTACT US</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Address: Beside Barshal Water Tank,
              <br />
              Manpur, Barhanti,
              <br />
              West Bengal 723156
            </p>
            <p className="mt-4 text-sm text-gray-400">kkghosh0099@gmail.com</p>
            <p className="mt-2 text-sm text-gray-400">+91 9007062180</p>

            <div className="mt-6 flex gap-4 text-xl">
              <i className="fa-brands fa-facebook rounded bg-blue-600 p-2 text-white transition hover:scale-110" />
              <i className="fa-brands fa-instagram rounded bg-gradient-to-r from-pink-500 to-yellow-500 p-2 text-white transition hover:scale-110" />
              <i className="fa-brands fa-youtube rounded bg-red-600 p-2 text-white transition hover:scale-110" />
              <i className="fa-brands fa-x-twitter rounded bg-blue-400 p-2 text-white transition hover:scale-110" />
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gray-900 py-10 text-white">
          <div className="text-center">
            <h3 className="mb-4 text-2xl">Kingsukh Guest House</h3>
            <div className="flex justify-center gap-6 text-2xl">
              <i className="fa-brands fa-facebook hover:text-pink-400" />
              <i className="fa-brands fa-instagram hover:text-pink-400" />
              <i className="fa-brands fa-x-twitter hover:text-pink-400" />
              <i className="fa-brands fa-linkedin hover:text-pink-400" />
            </div>
            <p className="mt-3 text-gray-500">
              Copyright © 2026 Kingsukh Guest House. All rights reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
