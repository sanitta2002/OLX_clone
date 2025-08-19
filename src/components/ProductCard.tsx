import { useEffect, useState } from "react"
import type { Product } from "../interface/Product"
import { useNavigate } from "react-router-dom"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase/firebase"
import '../style/productCard.css'
import Navbar from "../components/Navbar"
import Login from "../pages/Login"
import Category from "../components/Category"
import Footer from "../components/Footer"


function ProductCard() {
    const [products,setProducts]=useState<Product[]>([])
    const [openModal,setModal]=useState<boolean>(false)
    const toggleModal  = ()=>{setModal(!openModal)}

   const navigate = useNavigate()

   useEffect(()=>{
    async function fetchProducts(){
        try{
            const getproduct = await getDocs(collection(db,"products"))
            const prodList = getproduct.docs.map(doc=>({
                ...(doc.data() as Product),
                id:doc.id
            }))

            setProducts(prodList)
            
        }catch(error){
           console.error("Error fetching products:", error);
        }

    }
    fetchProducts()
   },[])
 
   function handleClick (id:string){
       navigate(`/ad/${id}`)
   }
  return (
    <>
    <Navbar toggleModal ={toggleModal }/>
      <Login toggleModal ={toggleModal } status={openModal}/>
      <Category/>
    
    <div className="product-grid">
      {products.map(p=>(
        <div key={p.id} onClick={()=>handleClick(p.id)} className="product-card">
         <img src={p.imageUrl}/>
         <div className="product-info">
           <p>₹{p.price}</p>
            <p>{p.category}</p>
            </div>
        </div>
      ))}
    </div>
    <Footer/>
    </>
  )
}

export default ProductCard
