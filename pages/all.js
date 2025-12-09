import Image from "next/image";
import { useRouter } from "next/router";
import Marquee from "react-fast-marquee";

const data = [
  {
    id: 1,
    name: "Acme Keyboard",
    price: "$150.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/keyboard.png?v=1690003507",
  },
  {
    id: 2,
    name: "Acme T-Shirt",
    price: "$20.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-color-black.png?v=1690003675",
  },
  {
    id: 3,
    name: "Acme Hoodie",
    price: "$50.00",
    image:
      "https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fhoodie-1.png%3Fv%3D1690003482&w=1920&q=75",
  },
  {
    id: 4,
    name: "Acme Stickers",
    price: "$4.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/sticker.png?v=1690003619",
  },
  {
    id: 5,
    name: "Acme Mug",
    price: "$15.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/mug-1.png?v=1690003527",
  },
  {
    id: 6,
    name: "Acme Slip-On Shoes",
    price: "$45.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/shoes-1.png?v=1690004109",
  },
  {
    id: 7,
    name: "Acme RainBow Sticker",
    price: "$4.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/sticker-rainbow.png?v=1690003602",
  },
  {
    id: 8,
    name: "Acme Cup",
    price: "$20.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/hat-1.png?v=1690002833",
  },
  {
    id: 9,
    name: "Acme Dog Sweater",
    price: "$20.00",
    image:
      "https://cdn.shopify.com/s/files/1/0754/3727/7491/files/dog-sweater-1.png?v=1690003132",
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
              className="text-white font-semibold text-sm "
              onClick={() => {
                router.push("index");
              }}
            >
              ACME STORE
            </button>
          </div>
          <div className="w-[55%] h-20 bg-neutral-900 flex justify-between p-7">
            <p className="text-neutral-400 hover:text-white transition-colours duration-300 cursor-pointer hover:underline">
              All
            </p>
            <p
              className="text-neutral-400 hover:text-white transition-colours duration-300 cursor-pointer hover:underline"
              onClick={() => {
                router.push("shirts");
              }}
            >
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
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            All
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Bags
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Drinkware
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Electronics
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Footwear
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Headware
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Hoodies
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Jackets
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Kids
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Pets
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Shirts
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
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
          <p className="text-neutral-400 text-sm mb-2 ">Sort By</p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Relevence
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Trending
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Latest arrivals
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:underline hover:text-white transition-colours duration-300">
            Price: Low to High
          </p>
          <p className="text-white font-[550] text-sm mb-2 hover:text-white transition-colours duration-300">
            Price: High to Low
          </p>
        </div>
      </div>
      <div className="border border-b w-[80%] border-neutral-600 translate-x-35 translate-y-20" />
      <div className="h-120 w-full bg-blue-500 flex">
        <div className="h-120 w-[15%] bg-neutral-900"></div>
        <div className="h-120 w-[15%] bg-neutral-900">
          <p className="text-neutral-400 font-[550] text-sm translate-y-45 p-2 cursor-pointer hover:underline hover:text-white transition-colours duration-300">
            Home
          </p>
          <p className="text-neutral-400 font-[550] text-sm translate-y-45 cursor-pointer p-2 hover:underline hover:text-white transition-colours duration-300">
            About
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45 cursor-pointer p-2 hover:underline hover:text-white transition-colours duration-300">
            Terms & Conditions
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45 cursor-pointer p-2 hover:underline hover:text-white transition-colours duration-300">
            Shipping & Return Policy
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45 cursor-pointer p-2 hover:underline hover:text-white transition-colours duration-300">
            Privacy Policy
          </p>
          <p className="text-neutral-400 font-[550] text-sm  translate-y-45 cursor-pointer p-2 hover:underline hover:text-white transition-colours duration-300">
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
          <p className="font-[550] text-sm text-white flex justify-center translate-y-7">
            Created by ▲ Vercel
          </p>
        </div>
      </div>
    </div>
  );
}
