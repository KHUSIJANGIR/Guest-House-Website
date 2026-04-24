import React, { useEffect, useState } from "react";

import hero3 from "../hero3.jpg";
import out1 from "../out (1).jpg";

function useReveal() {
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => {
              const next = new Set(prev);
              next.add(entry.target.id);
              return next;
            });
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

  return (id) =>
    visibleSections.has(id)
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-[70px]";
}

export default function AboutPage() {
  const revealClass = useReveal();

  return (
    <div className="bg-gray-50 text-gray-800">
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
          <a href="/" className="text-2xl font-extrabold text-pink-500">
            Kingsukh
          </a>

          <div className="hidden gap-8 font-bold text-pink-500 md:flex">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/#rooms">Rooms</a>
            <a href="/#services">Services</a>
            <a href="/#gallery">Gallery</a>
            <a href="/#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section className="bg-cover bg-center" style={{ backgroundImage: `url(${hero3})` }}>
        <div className="bg-black/60">
          <div className="mx-auto max-w-6xl px-6 py-28 text-center text-white md:py-32">
            <h1 className="mb-5 text-4xl font-bold md:text-5xl">About Kingsukh Guest House</h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-200">
              Experience comfort, warm hospitality, and the beauty of Barhanti in one peaceful stay at Kingsukh Guest House.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm md:text-base">
              <span className="rounded-full border border-white/30 bg-white/10 px-5 py-2 backdrop-blur-sm">
                Peaceful Natural Views
              </span>
              <span className="rounded-full border border-white/30 bg-white/10 px-5 py-2 backdrop-blur-sm">
                Comfortable Family Stay
              </span>
              <span className="rounded-full border border-white/30 bg-white/10 px-5 py-2 backdrop-blur-sm">
                Nearby Tourist Attractions
              </span>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href="#about-details" className="rounded-lg bg-pink-600 px-7 py-3 font-semibold text-white transition hover:bg-pink-700">
                Explore More
              </a>
              <a href="/#booking" className="rounded-lg border border-white/60 px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-gray-900">
                Book Your Stay
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about-details" data-reveal className={`bg-white py-20 transition-all duration-700 ${revealClass("about-details")}`}>
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img src={out1} alt="Kingsukh Guest House building" className="h-full w-full object-cover" />
          </div>

          <div>
            <div className="mb-6 flex items-center gap-5">
              <p className="text-2xl uppercase tracking-[0.28em] text-gray-900">About Us</p>
              <span className="h-1 w-24 rounded-full bg-pink-500" />
            </div>

            <h2 className="mb-8 text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              The Best Holidays Start Here!
            </h2>

            <p className="mb-8 text-lg leading-10 text-gray-500">
              Embark on a tranquil journey at our Kingsukh Guest House, enveloped by the scenic allure of Biharinath Hill, Baranti Hill, Susunia Hill, Joychandi Hill, Garhpanchkot, Baranti Dam, Maithon Dam, and the captivating Panchat Dam. Revel in the embrace of comfort, relish delightful meals, and unwind in our verdant garden oasis. Your ideal retreat beckons, promising a harmonious blend of nature&apos;s beauty and heartfelt hospitality. Explore the hidden gems of Purulia, creating memories that linger long after your stay.
            </p>

            <div className="mb-10 space-y-3 text-2xl font-bold leading-relaxed text-blue-700">
              <p>Address: Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156</p>
              <p>Contact us: +91 9007062180</p>
            </div>

            <a href="/#booking" className="inline-block rounded-lg bg-pink-600 px-10 py-4 text-xl font-bold text-white transition hover:bg-pink-700">
              BOOK NOW
            </a>
          </div>
        </div>
      </section>

      <section id="about-highlights" data-reveal className={`bg-gray-100 py-16 transition-all duration-700 ${revealClass("about-highlights")}`}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 text-center md:grid-cols-3">
          <div className="rounded-2xl bg-white p-8 shadow">
            <h3 className="mb-2 text-3xl font-bold text-pink-600">Cozy Stay</h3>
            <p className="text-gray-600">A calm and welcoming place for couples, families, and travelers.</p>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow">
            <h3 className="mb-2 text-3xl font-bold text-pink-600">Great Location</h3>
            <p className="text-gray-600">Close to Baranti Dam, hills, and popular sightseeing spots.</p>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow">
            <h3 className="mb-2 text-3xl font-bold text-pink-600">Warm Service</h3>
            <p className="text-gray-600">Comfort, helpful support, and a peaceful experience throughout your stay.</p>
          </div>
        </div>
      </section>

      <a href="https://wa.me/919007062180" className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110">
        <i className="fa-brands fa-whatsapp text-2xl" />
      </a>

      <footer data-reveal id="about-footer" className={`bg-gray-900 py-10 text-white transition-all duration-700 ${revealClass("about-footer")}`}>
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h3 className="mb-3 text-2xl font-semibold">Kingsukh Guest House</h3>
          <p className="text-gray-400">Comfort, nature, and heartfelt hospitality for a memorable stay.</p>
        </div>
      </footer>
    </div>
  );
}
