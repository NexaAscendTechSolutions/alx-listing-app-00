import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Layout from "../components/layout/Layout";
import Pill from "../components/Pill";
import { PROPERTYLISTINGSAMPLE, PropertyProps } from "../interfaces";
import heroBg from "../public/hero-bg.jpg"; // replace with your actual background image

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const filters = [
  "Top Villa",
  "Self Checkin",
  "Luxury",
  "Beachfront",
  "Pet Friendly",
  "Mountain View",
];

export default function Home() {
  return (
    <Layout>
      <div
        className={`${geistSans.className} ${geistMono.className} font-sans`}>
        {/* Hero Section */}
        <section
          className="relative w-full h-[400px] flex flex-col justify-center items-center text-white text-center px-4"
          style={{
            backgroundImage: `url(${heroBg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Find your favorite place here!
          </h1>
          <p className="text-lg sm:text-2xl">
            The best prices for over 2 million properties worldwide.
          </p>
        </section>

        {/* Filter Section */}
        <section className="flex flex-wrap justify-center gap-3 my-8">
          {filters.map((filter) => (
            <Pill key={filter} label={filter} />
          ))}
        </section>

        {/* Listing Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {PROPERTYLISTINGSAMPLE.map((property: PropertyProps, idx) => (
            <div
              key={idx}
              className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <div className="relative w-full h-56">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-lg mb-1">{property.name}</h2>
                <p className="text-indigo-600 font-bold mb-1">
                  ${property.price}
                </p>
                <p className="text-gray-600">Rating: {property.rating}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </Layout>
  );
}
