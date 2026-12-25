import { Outlet } from "react-router-dom";
import Header from "../pages/Header";
import Sidebar from "./Sidebar";


export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
        <Header/>
        
        <div className="flex min-h-[calc(100dvh-72px)] sm:min-h-[calc(100dvh-80px)]">
            <Sidebar/>
            {/* <main className="min-w-0 flex-1 overflow-x-hidden" > */}
            <main className=" min-w-0 flex-1 overflow-x-hidden">
            <Outlet/>
            </main >
        </div>
    </div>
  )
}
