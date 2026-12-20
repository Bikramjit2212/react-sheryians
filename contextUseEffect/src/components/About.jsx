import React, { useEffect } from 'react'

const About = () => {

    let interval = setInterval(()=>{
      console.log("in about");
      
    },1000)

    useEffect(()=>{
      console.log("About rendering..");
       return()=>{
        clearInterval(interval)
        console.log("triggered bcz about removed");        
       }
    },[])
  return (
    <div>
      <h1>About</h1>
    </div>
  )
}

export default About