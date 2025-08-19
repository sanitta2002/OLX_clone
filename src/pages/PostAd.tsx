import { useState } from "react"
import { uploadToCloudinary } from "../utils/uploadToCloudinary"
import { toast } from "react-toastify"
import '../style/adpost.css'
import { useAds } from "../context/AdContext"
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebase"
import { getAuth } from "firebase/auth"
import { useNavigate } from "react-router-dom"
import arrow from '../assets/leftArrow.png'
import Navbar from "../components/Navbar"
import Login from "../pages/Login"
import Category from "../components/Category"




function PostAd() {
    
    const [title,setTitle]=useState('')
    const [price,setPrice]=useState<number>(0)
    const [description,setdescription]=useState('')
    const [category,setCategory]=useState('')
    const [image,setImage] = useState<File|null>(null)
    const [imageUrl,setImageUrl]=useState("")
    const {addAd}=useAds()
    const navigate=useNavigate()

    const [openModal,setModal]=useState<boolean>(false)
    const toggleModal  = ()=>{setModal(!openModal)}



async function handleSubmit(e:React.FormEvent){
    e.preventDefault()
    if(!image || !category || price<=0 || !description.trim()){
        toast.error("please fill all fields")
        return
    }
    const uploadedImageUrl = await uploadToCloudinary(image)
    if(!uploadedImageUrl){
        toast.warning("image upload failed")
        return
    }
    setImageUrl(uploadedImageUrl)
    const auth=getAuth()
    const currentUser=auth.currentUser
    if(!currentUser){
       toast.error("You must be logged in to post");
    return;
    }
    
    const adData = {
    
    title,
    price,
    description,
    category,
    imageUrl: uploadedImageUrl,
    userName:currentUser.displayName,
  };
 
  await addDoc(collection(db,"products"),{
    ...adData,
    user: getAuth().currentUser?.uid
  })
  console.log(adData)
    toast.success("Ad Posted Successfully")


setTitle("");
setPrice(0);
setdescription("");
setCategory("");
setImage(null);
setImageUrl("");

 }



  return (
    <>
     <Navbar toggleModal ={toggleModal }/>
      <Login toggleModal ={toggleModal } status={openModal}/>
      <Category/>
  
      <img className="arrowimg" src={arrow} onClick={() => navigate("/myads")}/>
    

    <div className="postad-container">
      
      <h2>Post your Ad</h2>
      <div>

         
          
          <form onSubmit={handleSubmit} className="postad-form">
     
            <input type="text" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
            <input type="number" placeholder="price" value={price} onChange={(e)=>setPrice(Number(e.target.value))}  />
            <textarea placeholder="Description" value={description} onChange={(e)=>setdescription(e.target.value)}/>
                <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                    <option value="">Select Category</option>
                    <option value="Cars">Cars</option>
                    <option value="Mobile Phones">Mobile Phones</option>
                    <option value="Houses">Houses</option>
                    <option value="Scooters">Scooters</option>
                </select>

                <input type="file" accept="image/*" onChange={(e)=>setImage(e.target.files?.[0] ||null)} />
                <button type="submit">Post Ad</button>
          </form>
      
      </div>
      
    </div>
     </>
  )
}

export default PostAd
