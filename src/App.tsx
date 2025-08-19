import { ToastContainer } from "react-toastify"
import { AuthProvider } from "./context/AuthContext"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import ProtectedRoute from "./routes/ProtectedRoute"
import PostAd from "./pages/PostAd"
import MyAds from "./pages/MyAds"
import { AdProvider } from "./context/AdContext"
import ProductDetail from "./pages/ProductDetail"
import ProductCard from "./components/ProductCard"



function App() {


  return (
    <>
    <AdProvider>
      <BrowserRouter>
        <AuthProvider>
          <ToastContainer position="top-center" autoClose={3000} />
          <Routes>
          <Route  path={'/'} element={<ProductCard/>}/>

          <Route path={'/home'} element ={<ProtectedRoute>
            <Home />
          </ProtectedRoute>} />

          <Route path={'/post-ad'} element={
            <ProtectedRoute>
              <PostAd/>
            </ProtectedRoute>
          } />
          <Route path={'/myads'} element={<MyAds/>}/>
          <Route path={'/ad/:id'} element={<ProductDetail/>}/>
          
          </Routes>
        </AuthProvider>
      </BrowserRouter>
      </AdProvider>


    </>
  )
}

export default App
