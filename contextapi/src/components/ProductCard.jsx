
import React, { useContext } from "react";
import { myShop } from "../context/MyWeb";

const ProductCard = ({ product }) => {
  let {setCartItems} = useContext(myShop)
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">

      {/* Product Image */}
      <div className="relative bg-gray-50 h-64 flex items-center justify-center p-6 overflow-hidden">

        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500"
        />

        {/* Wishlist */}
        <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow hover:text-red-500 transition">
          ♡
        </button>

        {/* Category */}
        <span className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5">

        <h2 className="text-gray-800 font-semibold text-base line-clamp-1">
          {product.title}
        </h2>

        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-yellow-500">★</span>
          <span className="text-sm font-medium text-gray-700">
            {product.rating.rate}
          </span>
          <span className="text-xs text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price & Button */}
        <div className="flex items-center justify-between mt-5">

          <div>
            <p className="text-xs text-gray-400">Price</p>
            <h3 className="text-xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </h3>
          </div>

          <button onClick={()=>setCartItems(prev => [...prev, product])} className="bg-black text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 active:scale-95 transition">
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;
