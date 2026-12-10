"use client"; import {createContext,useContext,useEffect,useState} from "react";
const C=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(null),[loading,setLoading]=useState(true);
async function refreshUser(){try{const r=await fetch("/api/auth/me");const d=await r.json();setUser(d.user||null)}catch{setUser(null)}finally{setLoading(false)}}
useEffect(()=>{refreshUser()},[]);
async function logout(){await fetch("/api/auth/logout",{method:"POST"});setUser(null);location.href="/login"}
return <C.Provider value={{user,setUser,loading,refreshUser,logout}}>{children}</C.Provider>}
export function useAuth(){const c=useContext(C);if(!c)throw Error("useAuth requires AuthProvider");return c}