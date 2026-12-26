import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const ProductDetail = () => {
  const [singleProduct, setSingleProduct] = useState(null);

  let { id } = useParams();

  let getSingleProduct = async () => {
    try {
      let res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setSingleProduct(res.data);
    } catch (error) {
      console.log("Detail API Error", error);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  if (!singleProduct) {
    return <h2>Loading Product...</h2>;
  }
  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-400 mb-8">
          Home / {singleProduct.category} / Product Details
        </p>

        <div className="grid md:grid-cols-2 gap-12 bg-white p-6 md:p-10 rounded-2xl shadow-sm">
          {/* Product Image */}
          <div className="bg-gray-50 rounded-xl flex items-center justify-center p-8">
            <img
              src={singleProduct.image}
              alt={singleProduct.title}
              className="w-full h-[400px] object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <span className="text-sm uppercase tracking-widest text-gray-400">
              {singleProduct.category}
            </span>

            <h1 className="text-3xl font-bold text-gray-900 mt-3">
              {singleProduct.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-500">
                ⭐ {singleProduct.rating.rate}
              </span>

              <span className="text-gray-400 text-sm">
                ({singleProduct.rating.count} reviews)
              </span>
            </div>

            {/* Price */}
            <h2 className="text-3xl font-bold mt-6">${singleProduct.price}</h2>

            {/* Description */}
            <p className="text-gray-500 leading-7 mt-5">
              {singleProduct.description}
            </p>

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => onAddToCart(singleProduct)}
                className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
              >
                Add to Cart
              </button>

              <button className="border border-gray-300 px-5 py-3 rounded-lg hover:bg-gray-100">
                ♡
              </button>
            </div>

            {/* Extra information */}
            <div className="border-t mt-8 pt-5 space-y-3 text-sm">
              <p>✓ Available for purchase</p>
              <p>✓ Secure checkout</p>
              <p>✓ Quality product</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
