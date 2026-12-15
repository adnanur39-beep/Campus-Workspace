import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, NotebookPen, Menu, X } from "lucide-react";
import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import Button from "./ui/Button";

export default function Layout() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  async function logout() { await signOut(auth); setOpen(false); navigate("/"); }
  const links = user?.emailVerified
    ? [{to:"/dashboard",label:"Dashboard",icon:LayoutDashboard},{to:"/notes",label:"My Notes",icon:NotebookPen}]
    : [{to:"/",label:"Home",icon:BookOpen}];
  return <>
    <header className="site-header">
      <div className="nav-wrap">
        <NavLink to="/" className="brand"><span className="brand-mark"><GraduationCap size={22}/></span><span>Campus<span className="brand-accent">Workspace</span></span></NavLink>
        <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
        <nav className={open?"nav-links nav-open":"nav-links"}>
          {links.map(({to,label,icon:Icon})=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>isActive?"nav-link active":"nav-link"}><Icon size={17}/>{label}</NavLink>)}
          {user ? <Button variant="outline" size="sm" onClick={logout}><LogOut size={16}/> Sign out</Button> : <><NavLink className="nav-link" to="/login">Sign in</NavLink><Button size="sm" onClick={()=>navigate("/register")}>Create account</Button></>}
        </nav>
      </div>
    </header>
    <main><Outlet/></main>
    <footer className="footer"><div className="footer-inner"><span>© {new Date().getFullYear()} Campus Workspace</span><span>A calmer space for better learning.</span></div></footer>
  </>;
}