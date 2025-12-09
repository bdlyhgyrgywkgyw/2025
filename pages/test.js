export default function ProductList() {
  const products = [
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
  ];

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {products.map((item) => (
        <div
          key={item.id}
          className="relative flex p-3 rounded-lg w-80 h-80 bg-black"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover rounded-lg"
          />
          <button className="absolute top-1/3 left-1/3 h-12 w-65 bg-black/70 rounded-4xl flex justify-between items-center border border-neutral-800 cursor-pointer p-2">
            <p className="font-semibold text-xs text-white">{item.name}</p>
            <div className="h-10 w-28 bg-blue-600 rounded-3xl flex justify-center items-center px-3">
              <p className="font-semibold text-xs text-white">{item.price}</p>
            </div>
          </button>
        </div>
      ))}
    </div>
  );
}
