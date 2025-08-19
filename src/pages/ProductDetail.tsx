import { doc, getDoc } from "firebase/firestore"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { db } from "../firebase/firebase"
import type { Product } from "../interface/Product";
import '../style/addetails.css'
import arrow from '../assets/leftArrow.png'
import Footer from "../components/Footer";

function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const navigate=useNavigate()

    useEffect(()=>{
       async function fetchProduct(){
        if(!id) return
        try{
            const docRef = doc(db,"products",id)
            const docSnap = await getDoc(docRef)
            if(docSnap.exists()){
                setProduct({...docSnap.data(),id:docSnap.id} as Product)
            }else {
                console.log("No such document!");
            }
        }catch(error){
           console.error("Error fetching product:", error);
        }
    }
     
     fetchProduct()   
},[id])
  return (
    <>
    <img className="arrowimg" src={arrow} onClick={() => navigate("/")}/>
    
    <div className="ad-details-container">
      <img src={product?.imageUrl} className="ad-details-img" />
      <ol>
      <li><h2>{product?.title}</h2></li>
      <li><p><strong>Seller Name :</strong>{product?.userName}</p></li>
      <li><p><strong>Price:</strong> ₹{product?.price}</p></li>
      <li><p><strong>Category:</strong> {product?.category}</p></li>
      <li><p><strong>Description:</strong> {product?.description}</p></li>
      </ol>
    </div>
    <Footer/>
    </>
  )
}

export default ProductDetail
