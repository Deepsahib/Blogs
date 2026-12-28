import { createContext, useContext, useEffect, useState } from "react";
import { getMeService } from "../services/userService.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  async function getMe() {
 try {
     const response = await getMeService();
    console.log("response from the api is ",response);
    setUser({ userName: response.data.userName, isLoggedIn: true, userId: response.data.id });
 } catch (error) {
    console.log("Error is coming")
 }
 finally{
   setAuthLoading(false);
 }
  }

  useEffect(() => {
    getMe();
  }, []);

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  return <AuthContext.Provider value={{ user, setUser ,authLoading}}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
