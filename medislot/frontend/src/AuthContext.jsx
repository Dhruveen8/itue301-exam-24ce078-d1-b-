import React from 'react';
import{createContext,useContext,useState}from'react';const Context=createContext(null);export const useAuth=()=>useContext(Context);
export function AuthProvider({children}){const[session,setSession]=useState(()=>{try{return JSON.parse(localStorage.getItem('medislot-session'))}catch{return null}});
function login(data){localStorage.setItem('medislot-session',JSON.stringify(data));setSession(data)}function logout(){localStorage.removeItem('medislot-session');setSession(null)}
return <Context.Provider value={{user:session?.user,token:session?.token,role:session?.user?.role,login,logout}}>{children}</Context.Provider>}