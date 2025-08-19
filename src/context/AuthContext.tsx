import {createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AuthContextType } from "../interface/AuthContextType ";
import type { AppUser } from "../interface/User";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile, type User } from "firebase/auth";
import { auth } from "../firebase/firebase";


const AuthContext = createContext<AuthContextType |undefined>(undefined )

export const useAuth = ()=>{
    const contex = useContext(AuthContext)
    if(!contex){
        throw new Error ("error")
    }
    return contex
}

export const AuthProvider = ({children}:{children:ReactNode})=>{
 const [user,setUser] = useState<AppUser |null> (null)

 const login = async (email:string,password:string)=>{
    await signInWithEmailAndPassword(auth,email,password)
 }
 const signup = async(email:string,password:string ,name:string)=>{
    const userCredential =await createUserWithEmailAndPassword(auth,email,password)
    if(userCredential.user){
        await updateProfile(userCredential.user,{displayName:name})
    }
 }
 const logout = async ()=>{
    setUser(null)
    await signOut(auth)
 }

 useEffect(()=>{
      const  NoUser = onAuthStateChanged(auth,(currentUser:(User | null))=>{
        if(currentUser){
            const appUser:AppUser={
                uid:currentUser.uid,
                email:currentUser.email,
                displayName:currentUser.displayName
            }
            console.log(appUser)
            setUser(appUser)
        }
      })
      return ()=>NoUser()
 },[])

 return (
    <AuthContext.Provider value={{user,login,signup,logout}}>
        {children}
    </AuthContext.Provider>
 )

}

