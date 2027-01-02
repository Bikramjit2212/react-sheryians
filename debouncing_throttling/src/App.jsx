import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [searchData, setsearchData] = useState(null);
  const [productsData, setproductsData] = useState([]);
  const [scrollY, setscrollY] = useState(null)

  let throttle = false
  let getProducts = async () => {
    let res = await axios.get("https://fakestoreapi.com/products");
    setproductsData(res.data);
  };

  let filteredData = () => {
    let result = productsData.filter((val) => {
      return val.title.toLowerCase().includes(searchData.toLowerCase());
    });
    setproductsData(result);
  };

  // debouncing
  useEffect(() => {
    if (!searchData) return;
    let timeout = setTimeout(() => {
      filteredData();
    }, 1000);
    return () => clearTimeout(timeout); // this is the cleanup function if I dont use this then it will run everytime I write soething in the search bar
  }, [searchData]);
  // --------------------------

  // throtling
  useEffect(() => {


    let handleScroll = ()=>{
    if(throttle) return
      throttle=true
      console.log("scroll triggered");
      setscrollY(window.scrollY)

      setTimeout(()=>{
        throttle = false
      }, 5000)
    }
    window.addEventListener("scroll", handleScroll);

    return ()=> window.removeEventListener('scroll', handleScroll)
  },[]);
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      debouncing
      <input
        style={{ padding: "10px 30px" }}
        type="text"
        placeholder="search products..."
        onChange={(e) => setsearchData(e.target.value)}
      />
      {productsData.map((val) => {
        return <h1 key={val.id}>{val.title}</h1>;
      })}
    </div>
  );
};

export default App;
