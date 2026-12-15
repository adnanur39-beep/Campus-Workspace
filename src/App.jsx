import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import NotFound from "./pages/NotFound";

function AppRoutes(){
  const {user,loading}=useAuth();
  if(loading)return <div className="screen-loader"><div className="spinner"/><p>Preparing your workspace…</p></div>;
  return <Routes><Route element={<Layout/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={user?.emailVerified?<Navigate to="/dashboard" replace/>:<Login/>}/>
    <Route path="/register" element={user?<Navigate to={user.emailVerified?"/dashboard":"/login?verify=1"} replace/>:<Register/>}/>
    <Route element={<ProtectedRoute/>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/notes" element={<Notes/>}/></Route>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>;
}
export default function App(){return <AppRoutes/>;}