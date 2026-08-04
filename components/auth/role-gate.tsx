'use client';
import { useAuth, canAccess } from '@/lib/hooks/use-auth';import type { Role } from '@/lib/types/content';
export function RoleGate({allowed,children}:{allowed:Role[];children:React.ReactNode}){const{role,loading}=useAuth();if(loading)return <div className="p-8">Checking permissions…</div>;if(!canAccess(role,allowed))return <div className="mx-auto max-w-xl p-8"><h1 className="text-2xl font-bold">Access denied</h1><p className="text-slate-500">This area is protected by Firebase Authentication roles.</p></div>;return <>{children}</>}
