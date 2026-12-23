
import React from "react";

const ProductCard = ({ product, setCartItems }) => {

  const addToCart = () => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">

      {/* Image Section */}
      <div className="relative h-64 bg-gray-50 flex items-center justify-center p-6 overflow-hidden">

        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500"
        />

        <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1.5 rounded-full capitalize">
          {product.category}
        </span>

        <button className="absolute top-4 right-4 bg-white rounded-full w-9 h-9 shadow flex items-center justify-center hover:text-red-500 transition">
          ♡
        </button>
      </div>

      {/* Product Information */}
      <div className="p-5">

        <h2 className="text-gray-800 font-semibold text-base line-clamp-1">
          {product.title}
        </h2>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-yellow-500">★</span>

          <span className="text-sm font-semibold text-gray-700">
            {product.rating?.rate ?? "N/A"}
          </span>

          <span className="text-xs text-gray-400">
            ({product.rating?.count ?? 0} reviews)
          </span>
        </div>

        {/* Price and Cart */}
        <div className="flex items-center justify-between mt-5">

          <div>
            <p className="text-xs text-gray-400">Price</p>

            <h3 className="text-xl font-bold text-gray-900">
              ${Number(product.price).toFixed(2)}
            </h3>
          </div>

          <button
            onClick={()=>setCartItems((prev)=>[...prev,product])}
            className="bg-black text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 active:scale-95 transition"
          >
            + Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;
