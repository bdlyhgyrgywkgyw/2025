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
            <button className="text-white font-semibold text-base">
              ACME STORE
            </button>
          </div>
          <div className="w-[55%] h-20 bg-neutral-900 flex justify-between p-7">
            <button
              className="text-neutral-400 hover:text-white transition-colours duration-300 cursor-pointer hover:underline"
              onClick={() => {
                router.push("all");
              }}
            >
              All
            </button>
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
      <div className="h-150 w-full bg-neutral-900 flex justify-around">
        <div className="relative h-150 w-[55%] bg-black rounded-xl border border-neutral-800 overflow-hidden p-15 border border-gray-500 hover:border-blue-500">
          <img
            src="https://cdn.shopify.com/s/files/1/0754/3727/7491/files/t-shirt-1.png?v=1689798965"
            alt="T-shirt"
            className="h-full w-full object-cover"
          />
          <button className="absolute top-1/3 left-1/3 -translate-x-1/1 translate-y-6  h-12 w-65 bg-black rounded-3xl flex justify-between items-center border border-neutral-800 cursor-pointer p-2">
            <p className="font-semibold text-xs text-white">
              Acme Circles T-Shirt
            </p>
            <div className="h-10 w-28 bg-blue-600 rounded-3xl flex justify-center items-center px-3">
              <p className="font-semibold text-xs">$20.00 USD</p>
            </div>
          </button>
        </div>
        <div className="h-145 w-[40%] bg-neutral-900 rounded-xl space-y-3">
          <div className="h-73 w-full bg-black flex justify-center items-center rounded-xl border border-neutral-800 border border-gray-500 hover:border-blue-500">
            <img
              src="https://cdn.shopify.com/s/files/1/0754/3727/7491/files/bag-1-dark.png?v=1689796304"
              alt="T-shirt"
              className="h-100 w-100 object-cover"
            />
            <button className="absolute -translate-x-35 translate-y-25 h-12 w-68 bg-black rounded-3xl flex justify-between items-center border border-neutral-800 cursor-pointer p-2">
              <p className="font-semibold text-xs text-white">
                Acme Drawstring Bag
              </p>
              <div className="h-10 w-28 bg-blue-600 rounded-3xl flex justify-center items-center px-3">
                <p className="font-semibold text-xs">$12.00 USD</p>
              </div>
            </button>
          </div>
          <div className="h-74 w-full bg-black flex justify-center items-center rounded-xl border border-neutral-800 border border-gray-500 hover:border-blue-500">
            <img
              src="https://cdn.shopify.com/s/files/1/0754/3727/7491/files/cup-black.png?v=1690003088"
              alt="T-shirt"
              className="h-100 w-100 object-cover"
            />
            <button className="absolute -translate-x-44 translate-y-25 h-12 w-50 bg-black rounded-3xl flex justify-between items-center border border-neutral-800 cursor-pointer p-2">
              <p className="font-semibold text-xs text-white">Acme Cup</p>
              <div className="h-8 w-28 bg-blue-600 rounded-3xl flex justify-center items-center px-3">
                <p className="font-semibold text-xs">$12.00 USD</p>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div className="h-60 w-full bg-blue-500">
        <Marquee speed={25}>
          <div className="h-fullscreen w-full bg-neutral-900 flex p-10 gap-3">
            {data.map((item) => (
              <div
                key={item.id}
                className="relative flex p-3 rounded-lg w-100 h-60 bg-black border border-black hover:border-blue-500"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-50 w-50 object-cover rounded-lg translate-x-17"
                />
                <button className="absolute translate-y-35 w-65 bg-black rounded-4xl flex justify-between items-center border border-neutral-800 cursor-pointer p-2">
                  <p className="font-semibold text-xs text-white">
                    {item.name}
                  </p>
                  <div className="h-10 w-28 bg-blue-600 rounded-3xl flex justify-center items-center px-3">
                    <p className="font-semibold text-xs text-white">
                      {item.price}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </Marquee>
      </div>
      <div className="border border-b w-[80%] border-neutral-600 translate-x-35 translate-y-20" />
      <div className="h-120 w-full bg-blue-500 flex">
        <div className="h-120 w-[15%] bg-neutral-900"></div>
        <div className="h-120 w-[15%] bg-neutral-900">
          <p className="text-white font-[550] text-sm hover:underline cursor-pointer translate-y-45 p-2 hover:text-white transition-colours duration-300">
            Home
          </p>
          <p className="text-neutral-400 font-[550] text-sm hover:underline cursor-pointer translate-y-45 p-2 hover:text-white transition-colours duration-300">
            About
          </p>
          <p className="text-neutral-400 font-[550] text-sm hover:underline cursor-pointer  translate-y-45 p-2 hover:text-white transition-colours duration-300">
            Terms & Conditions
          </p>
          <p className="text-neutral-400 font-[550] text-sm  hover:underline cursor-pointer translate-y-45  p-2 hover:text-white transition-colours duration-300">
            Shipping & Return Policy
          </p>
          <p className="text-neutral-400 font-[550] text-sm hover:underline cursor-pointer translate-y-45 p-2 hover:text-white transition-colours duration-300">
            Privacy Policy
          </p>
          <p className="text-neutral-400 font-[550] text-sm hover:underline cursor-pointer translate-y-45 p-2 hover:text-white transition-colours duration-300">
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
