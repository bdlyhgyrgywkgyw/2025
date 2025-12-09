import Image from "next/image";
import { useRouter } from "next/router";
import Marquee from "react-fast-marquee";

const data = [
  {
    id: 1,
    name: "Acme T-Shirt",
    price: "$20.00 USD",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-color-black.png?v=1690003675",
  },
  {
    id: 2,
    name: "Acme Prism T-Shirt",
    price: "$25.00 USD",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-spiral-1.png?v=1690003571",
  },
  {
    id: 3,
    name: "Acme Circle T-Shirt",
    price: "$50.00 USD",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-1.png?v=1689798965",
  },
];

export default function Home() {
  const router = useRouter();
  const filteredData = data;
  return (
    <div>
      <div className="w-100% h-20 bg-red-500 flex">
        <div className="w-[25%] h-20 bg-blue-500 flex">
          <div className="w-[15%] h-20 bg-red-500"></div>
          <div className="w-[30%] h-20 bg-neutral-900 flex justify-center items-center">
            <button
              className="text-white font-semibold text-sm"
              onClick={() => {
                router.back("index");
              }}
            >
              ACME STORE
            </button>
          </div>
          <div className="w-[55%] h-20 bg-neutral-900 flex justify-between p-7">
            <p
              className="text-neutral-400 hover:text-white transition-colours duration-300 cursor-pointer hover:underline"
              onClick={() => {
                router.push("all");
              }}
            >
              All
            </p>
            <p className="text-neutral-400 hover:text-white transition-colours duration-300 cursor-pointer hover:underline">
              Shirts
            </p>
            <p
              className="text-neutral-400 hover:text-white transition-colours duration-300 cursor-pointer hover:underline"
              onClick={() => {
                router.push("stickers");
              }}
            >
              Stickers
            </p>
          </div>
        </div>
        <div className="w-[70%] h-20 bg-neutral-900 flex justify-center items-center">
          <div className="relative w-120 -translate-x-20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="absolute right-3 top-3 w-4 h-4 text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"
              />
            </svg>

            <input
              type="text"
              placeholder="Search for products..."
              className="w-120 h-10 pl-3 bg-neutral-900 border border-neutral-700 font-medium rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-neutral-700 bg-black placeholder-neutral-400"
            />
          </div>
        </div>
        <div className="w-[5%] h-20 bg-amber-500"></div>
      </div>
      <div className="flex">
        <div className="h-180 w-[15%] bg-neutral-900 p-5">
          <p className="text-neutral-400 text-sm mb-2">Collections</p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            All
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Bags
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Drinkware
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Electronics
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Footwear
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Headware
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Hoodies
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Jackets
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Kids
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Pets
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Shirts
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Stickers
          </p>
        </div>
        <div className="h-fullscreen w-full bg-neutral-900 flex grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="relative flex p-3 rounded-lg w-80 h-80 bg-black border border-black hover:border-blue-500"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover rounded-lg"
              />
              <button className="absolute translate-y-55 w-65 bg-black rounded-4xl flex justify-between items-center border border-neutral-800 cursor-pointer p-2">
                <p className="font-semibold text-xs text-white">{item.name}</p>
                <div className="h-10 w-28 bg-blue-600 rounded-3xl flex justify-center items-center px-3">
                  <p className="font-semibold text-xs text-white">
                    {item.price}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>
        <div className="w-[15%] h-fullscreen bg-neutral-900 p-5 ">
          <p className="text-neutral-400 text-sm mb-2">Sort By</p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Relevence
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Trending
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Latest arrivals
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline cursor-pointer">
            Price: Low to High
          </p>
          <p className="text-white font-[550] text-sm mb-2">
            Price: High to Low
          </p>
        </div>
      </div>
      <div className="border border-b w-[80%] border-neutral-600 translate-x-35 translate-y-20" />
      <div className="h-120 w-full bg-blue-500 flex">
        <div className="h-120 w-[15%] bg-neutral-900"></div>
        <div className="h-120 w-[15%] bg-neutral-900">
          <p className="text-white font-[550] text-sm translate-y-45 p-2 hover:underline cursor-pointer hover:text-white transition-colours duration-300">
            Home
          </p>
          <p className="text-neutral-400 font-[550] text-sm translate-y-45 p-2 hover:underline cursor-pointer hover:text-white transition-colours duration-300">
            About
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45 p-2 hover:underline cursor-pointer hover:text-white transition-colours duration-300">
            Terms & Conditions
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45  p-2 hover:underline cursor-pointer hover:text-white transition-colours duration-300">
            Shipping & Return Policy
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45 p-2 hover:underline cursor-pointer hover:text-white transition-colours duration-300">
            Privacy Policy
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45 p-2 hover:underline cursor-pointer hover:text-white transition-colours duration-300">
            FAQ
          </p>
        </div>
        <div className="h-120 w-[55%] bg-neutral-900"></div>
        <div className="h-120 w-[15%] bg-neutral-900">
          <div className="h-10 w-25 bg-black translate-y-45 rounded-lg border border-neutral-600 flex">
            <div className="h-10 w-[40%] bg-black rounded-lg border border-neutral-600"></div>
            <div className="h-10 w-[60%] bg-black rounded-lg border border-neutral-600 flex justify-center items-center">
              <p className="font-[550] text-sm">Deploy</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border border-b w-full border-neutral-600 " />
      <div className="h-20 w-full bg-lime-500 flex">
        <div className="h-20 w-[40%] bg-neutral-900">
          <p className="font-[550] text-sm text-neutral-400 flex justify-center translate-y-7">
            © 2023-2025 ACME, Inc. All rights reserved. | View the source
          </p>
        </div>
        <div className="h-20 w-[40%] bg-neutral-900"></div>
        <div className="h-20 w-[20%] bg-neutral-900">
          <p className="font-[550] text-sm text-white cursor-pointer flex justify-center translate-y-7">
            Created by ▲ Vercel
          </p>
        </div>
      </div>
    </div>
  );
}
