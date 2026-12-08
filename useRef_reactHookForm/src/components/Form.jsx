import React, { useRef, useState } from "react";

const Form = () => {
  const [products, setProducts] = useState({});
  console.log(products);

  const formRef = useRef({});
  console.log(formRef);

  const handleSubmit = (e) => {
    e.preventDefault();

    let obj = {
      pName: formRef.current.productName.value,
      price: formRef.current.price.value,
      category: formRef.current.category.value,
      image: formRef.current.image.value,
    };
    setProducts(obj);
  };

  return (
    <div className="w-80">
      <form
        onSubmit={handleSubmit}
        className="flex p-6 rounded bg-white flex-col gap-4"
      >
        <input
          ref={(e) => (formRef.current.productName = e)}
          className="p-2 border border-gray-400 rounded"
          type="text"
          placeholder="Product Name"
        />

        <input
          ref={(e) => (formRef.current.price = e)}
          className="p-2 border border-gray-400 rounded"
          type="text"
          placeholder="Price"
        />

        <span>Select Category</span>

        <select
          ref={(e) => (formRef.current.category = e)}
          className="p-2 border border-gray-400 rounded"
        >
          <option value="MENS">Mens</option>
          <option value="WOMEN">Women</option>
          <option value="Kids">Kids</option>
        </select>

        <input
          ref={(e) => (formRef.current.image = e)}
          className="p-2 border border-gray-400 rounded"
          type="URL"
          placeholder="image"
        />

        <button className="p-2 bg-blue-600 text-white rounded ">CREATE</button>
      </form>
    </div>
  );
};

export default Form;
