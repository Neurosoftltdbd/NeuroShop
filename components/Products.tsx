import Image from "next/image";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Vitamin C Supplement",
      price: "$19.99",
      image: "/nhrepon.png",
    },
    {
      id: 2,
      name: "Vitamin D Supplement",
      price: "$29.99",
      image: "/nhrepon.png",
    },
    {
      id: 3,
      name: "Vitamin E Supplement",
      price: "$39.99",
      image: "/nhrepon.png",
    },
    {
      id: 4,
      name: "Vitamin B12 Supplement",
      price: "$49.99",
      image: "/nhrepon.png",
    },
    {
      id: 5,
      name: "Vitamin C Supplement",
      price: "$19.99",
      image: "/nhrepon.png",
    },
    {
      id: 6,
      name: "Vitamin D Supplement",
      price: "$29.99",
      image: "/nhrepon.png",
    },
    {
      id: 7,
      name: "Vitamin E Supplement",
      price: "$39.99",
      image: "/nhrepon.png",
    },
    {
      id: 8,
      name: "Vitamin B12 Supplement",
      price: "$49.99",
      image: "/nhrepon.png",
    },
    {
      id: 9,
      name: "Vitamin C Supplement",
      price: "$19.99",
      image: "/nhrepon.png",
    },
    {
      id: 10,
      name: "Vitamin D Supplement",
      price: "$29.99",
      image: "/nhrepon.png",
    },
    {
      id: 11,
      name: "Vitamin E Supplement",
      price: "$39.99",
      image: "/nhrepon.png",
    },
    {
      id: 12,
      name: "Vitamin B12 Supplement",
      price: "$49.99",
      image: "/nhrepon.png",
    },
  ];
  return (
    <section className="w-full flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-gray-900 dark:text-gray-100">
            Our Products
          </h1>
          <p className="text-md text-gray-900 dark:text-gray-400 mb-8">
            Explore our wide range of health and wellness products designed to
            meet your needs.
          </p>
        </div>
        {/* Product listings would go here */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products &&
            products.map((product) => (
              <div
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4"
                key={product.id}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={200}
                  height={200}
                  className="mx-auto mb-4 rounded"
                />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {product.name}
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {product.price}
                </p>
                <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded">
                  Add to Cart
                </button>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
