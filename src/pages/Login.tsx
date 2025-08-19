import { Modal, ModalBody } from "flowbite-react";
import '../style/login.css';
import close from '../assets/close.svg'
import google from '../assets/google.png'
import guita from '../assets/guita.png'
import React, { useEffect, useState } from "react";
import type { AuthContextType } from "../interface/AuthContextType ";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


type LoginProps = {
  toggleModal: () => void;
  status: boolean;
};

type ViewState = "emailLogin" | "emailSignup";

export default function Login({ toggleModal, status }: LoginProps) {
  const [view, setView] = useState<ViewState>('emailLogin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name,setName]=useState('')
  const { user, login, signup, logout }: AuthContextType = useAuth()
  const navigate = useNavigate()
  useEffect(() => {
    if (!status) {
      setEmail('')
      setPassword('')
      setView('emailLogin')
    }
  }, [status])

  function isValidEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPassword(password: string) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/.test(password);
  }

  async function handleLogin(e: React.FormEvent): Promise<void> {
    e.preventDefault()
    if (!isValidEmail(email)) {
      toast.warning("Please enter a valid email")
    }
    if (!isValidPassword(password)) {
      toast.warning("Please enter a valid password")
    }
    try {
      await login(email, password)
      toast.success("Login successful")
      toggleModal()
      navigate('/home')

      toggleModal()
    } catch (error) {
      toast.error("Login failed")
      console.error(error)
    }
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()

    if (!isValidEmail(email)) {
      toast.warning("Please enter a valid email")
    }
    if (!isValidPassword(password)) {
      toast.warning("Password must 6")
    }

    try {
      await signup(email, password,name)
      toast.success("Signup successful")
      toggleModal()

    } catch (error) {
      toast.error("signUp failed")
      console.error(error)
    }
  }

  async function handlelogout() {
    if (user) {
      await logout()
      navigate('/')
      toggleModal()
      toast.success("logout successfuly")
    }
  }

  function handleAds() {
    if (user) {
      navigate('/myads')
    }
  }

  return (
    <Modal
      show={status}
      onClose={toggleModal}
    >
      <div className={`login-modal-content ${user ? "logout-right" : ""}`} >
        <img src={close} onClick={toggleModal} className="login-close-icon" />

        <ModalBody className="login-modal-body">
          {user ? (
            <div className="logged-in-view">

              <h2>Welcome, {user.displayName}</h2>
              <p onClick={handleAds}>My Ads</p>
              <button onClick={handlelogout} className="logout-btn">LogOut</button>


            </div>

          ) : (
            <>

              <div className="guita">
                <img src={guita} />
              </div>
              <div className="login-google-btn" >
                <img src={google} className="login-google-icon" />
                <p>Continue with Google</p>

              </div>

              <div className="login-divider">
                <span>OR</span>
              </div>

              <form onSubmit={view === "emailLogin" ? handleLogin : handleSignup} className="login-form">


                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="login-input" />
                <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} className="login-input" />
                {view !== "emailLogin" && <input type="name" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} className="login-input" />}                <button type="submit" className="login-submit-btn">
                  {view === "emailLogin" ? "login" : "sign up"}
                </button>
              </form>

              <div className="login-switch">
                {view === "emailLogin" ? (
                  <p>
                    Dont have an account?{" "}
                    <span onClick={() => setView("emailSignup")}>Sign up</span>
                  </p>
                ) : (
                  <p>
                    Already have an account?{" "}
                    <span onClick={() => setView("emailLogin")}>Login</span>
                  </p>
                )}
              </div>

              <div className="login-terms">
                <p>By continuing, you agree to our</p>
                <p className="highlight">Terms & Conditions and Privacy Policy</p>
              </div>

            </>
          )}


        </ModalBody>

      </div>
    </Modal>
  );
}
