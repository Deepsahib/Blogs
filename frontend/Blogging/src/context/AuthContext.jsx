import { createContext, useContext, useEffect, useState } from "react";
import { getMeService } from "../services/userService.js";

const AuthContext=createContext();


export const AuthProvider=({children})=>{


   async function getMe(){
   const response=await getMeService();
   console.log("response is ",response);
   }

   useEffect(() => {
    getMe(); 
   }, [])
   


  const [user, setUser] = useState(null)

    return(
        <AuthContext.Provider value={{user,setUser}}>
        {children}
        </AuthContext.Provider>
    )
}

export const useAuth=()=>{
    return useContext(AuthContext)
}