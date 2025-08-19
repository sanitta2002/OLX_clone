import { useState } from "react"
import Login from "./Login"

import ProductCard from "../components/ProductCard"



function Home() {
    const [openModal,setModal]=useState<boolean>(false)
    const toggleModal  = ()=>{setModal(!openModal)}

  return (
    <div>
      <Login toggleModal ={toggleModal } status={openModal}/>
      <ProductCard/>
      
    </div>
  )
}

export default Home
