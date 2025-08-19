import { collection, deleteDoc, doc, getDocs, query, updateDoc, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import type { Product } from "../interface/Product";
import { useAuth } from "../context/AuthContext";
import '../style/myads.css'
import Category from "../components/Category";
import Navbar from "../components/Navbar";
import Login from "./Login";
import load from '../assets/loading.gif'
import { toast } from "react-toastify";
import { uploadToCloudinary } from "../utils/uploadToCloudinary";
import noPost from '../assets/noPost.webp'
import { Link } from "react-router-dom";
import Footer from "../components/Footer";



function MyAds() {
  const { user } = useAuth()

  const [products, setProducts] = useState<Product[]>([]);
  const [openModal, setModal] = useState<boolean>(false)
  const toggleModal = () => { setModal(!openModal) }

  const [loading, setLoading] = useState(true)
  const [edit,setEdit]=useState<Product | null>(null)
  const [image, setImage] = useState<File | null>(null);


  async function fetchData() {
    setLoading(true)
    const userUid = user?.uid
    const productref = collection(db, "products");
    // console.log(userUid, "firebase")
    const q = query(productref, where("user", "==", userUid));

    const querySnapshot = await getDocs(q);
    const response: Product[] = []
    querySnapshot.forEach((doc) => {
      response.push({...doc.data(), id:doc.id} as Product);
    });
    console.log(response)
    setProducts(response)
    setLoading(false)

  }

  useEffect(() => {
    fetchData()
  }, [user])


  async function handleDelete(id:string){
    try {
      await deleteDoc(doc(db,"products",id))
      setProducts((prev)=>prev.filter((p)=>p.id!==id))
    } catch (error) {
      console.log(error)
    }
  }

  async function handleUpdate(e:React.FocusEvent<HTMLFormElement>){
     e.preventDefault()
     if(!edit || !edit.id) return
     let uploadedUrl  = edit.imageUrl

       if(image){
        const uploadedImageUrl = await uploadToCloudinary(image)

       if(!uploadedImageUrl){
        toast.warning("Image upload failed")
        return
       }
       uploadedUrl = uploadedImageUrl
       }

       
     
      const editedData={
        title: edit.title,
        price: edit.price,
        category: edit.category,
        description: edit.description,
        imageUrl:uploadedUrl
      }

     try {
      await updateDoc(doc(db,"products",edit.id),{
        ...editedData
      })
      setProducts((prev)=>
        prev.map((p)=>p.id===edit.id ? {...edit,imageUrl:uploadedUrl}:p))
      toast.success("updated successfully")
      setEdit(null)
     } catch (error) {
       toast.error("Failed to update")
     }
  }

  return (
    <>
      <Navbar toggleModal={toggleModal} />
      <Login toggleModal={toggleModal} status={openModal} />
      <Category />
      <Link className='link' to={'/home'}>/Home/Cars/</Link>
      <div className="container">
        <h2 className="heading">my Ads</h2>
        {loading ? (
          <>
          <img src={load}  className="load"/>
          
          </>
        ) :
          products.length === 0 ? (
            <img className="nopost" src={noPost}/>
          ) : (
            <div className="list">
              {products.map((ad) => (
                <div key={ad.id} className="card">
                  <Link to={`/ad/${ad.id}`}>
                  <img src={ad.imageUrl} alt={ad.title} className="image" />
                  </Link>
                  <h3 className="title">{ad.title}</h3>
                  <p className="detail"><strong>Price:</strong> ₹{ad.price} </p>
                  <p className="detail"><strong>Category:</strong> {ad.category}</p>
                  <button onClick={()=>handleDelete(ad.id)}>Delete</button>
                  <button onClick={()=>setEdit(ad)}>Edit</button>
                </div>
              ))}
            </div>

          )}
          {edit && (
            <div className="modal-backdrop">
              <div className="modal">
                <h3>Edit Ad</h3>
                <form onSubmit={handleUpdate}>
                 <input type="text" placeholder="title" value={edit.title} onChange={(e)=>setEdit({...edit,title:e.target.value})} />
                 <input type="number" placeholder="price" value={edit.price} onChange={(e)=>setEdit({...edit,price:Number(e.target.value)})} />
                 <textarea placeholder="Description" value={edit.description} onChange={(e)=>setEdit({...edit,description:e.target.value})}/>
                  <select value={edit.category} onChange={(e)=>setEdit({...edit,category:e.target.value})}>
                    <option value="">Select Category</option>
                    <option value="Cars">Cars</option>
                    <option value="Mobile Phones">Mobile Phones</option>
                    <option value="Houses">Houses</option>
                    <option value="Scooters">Scooters</option>
          
                </select>
                 <input type="file" accept="image/*" onChange={(e)=>setImage(e.target.files?.[0] ||null)}/>
                 <button type="submit">Update</button>
                <button type="button" onClick={() => setEdit(null)}>
                  Cancel
                </button>
                </form>
              </div>
            </div>
          )}

      </div>
      <Footer/>
    </>
  )
}

export default MyAds
