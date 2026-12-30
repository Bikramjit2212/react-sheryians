import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { axiosInstance } from '../config/axiosInstance'

const Productpage = () => {
    const [productsData, setproductsData] = useState([])
    const [isLoading, setisLoading] = useState(true)
    let getproductsdata = async()=>{
        try {
            let res = await axiosInstance.get('/products')
            console.log(res);
            setproductsData(res.data)
            setisLoading(false)
        } catch (error) {
            console.log("error in products", error);
            
        }
    }
    useEffect(() => {
      getproductsdata()
    }, [])

    if(isLoading) return <h1 className='text-4xl'>Products Loading...</h1>
    
  return (
    <div  className='grid grid-cols-4 gap-5'>
     { productsData.map((val) => (
        <ProductCard key={val.id} product={val} />
      ))}
    </div>
  )
}

export default Productpage
