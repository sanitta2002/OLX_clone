import { createContext, useContext, useState, type ReactNode } from "react"
import type { Product } from "../interface/Product"



type AdcontextType ={
    ads:Product[]
    addAd:(ad:Product)=>void
}

const Adcontext =createContext<AdcontextType |undefined>(undefined) 

export const useAds =()=>{
    const context=useContext(Adcontext)
    if(!context){
        throw new Error("error")
    }
    return context
}

export function AdProvider({children}:{children:ReactNode}){
    const [ads,setAds] = useState<Product[]>([])

    const addAd = (ad:Product)=>{
        setAds((prev)=>[...prev,ad])
    }
    return (
        <Adcontext.Provider value={{ads,addAd}}>
            {children}
        </Adcontext.Provider>
    )
}