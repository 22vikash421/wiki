'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, githubProvider, googleProvider } from '@/lib/firebase/client';
import type { Role } from '@/lib/types/content';
type AuthContextValue={user:User|null;role:Role;loading:boolean;login:(e:string,p:string)=>Promise<void>;register:(e:string,p:string)=>Promise<void>;resetPassword:(e:string)=>Promise<void>;signInWithProvider:(p:'google'|'github')=>Promise<void>;logout:()=>Promise<void>};
const AuthContext=createContext<AuthContextValue|null>(null);
export function AuthProvider({children}:{children:React.ReactNode}){const[user,setUser]=useState<User|null>(null);const[loading,setLoading]=useState(true);useEffect(()=>onAuthStateChanged(auth,u=>{setUser(u);setLoading(false)}),[]);const value=useMemo<AuthContextValue>(()=>({user,role:(user?.emailVerified?'author':'user'),loading,login:async(e,p)=>{await signInWithEmailAndPassword(auth,e,p)},register:async(e,p)=>{const c=await createUserWithEmailAndPassword(auth,e,p);await sendEmailVerification(c.user)},resetPassword:async e=>sendPasswordResetEmail(auth,e),signInWithProvider:async p=>{await signInWithPopup(auth,p==='google'?googleProvider:githubProvider)},logout:()=>signOut(auth)}),[user,loading]);return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>}
export function useAuth(){const ctx=useContext(AuthContext);if(!ctx)throw new Error('useAuth must be used inside AuthProvider');return ctx}
export function canAccess(role:Role,allowed:Role[]){const rank:Record<Role,number>={'user':0,'author':1,'editor':2,'admin':3,'super-admin':4};return allowed.some(r=>rank[role]>=rank[r])}
