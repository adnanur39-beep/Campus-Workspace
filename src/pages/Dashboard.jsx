import { Link } from "react-router-dom";
import { NotebookPen, Plus, ShieldCheck, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Dashboard(){
  const {user}=useAuth();
  return <div className="dashboard-page section-wrap">
    <div className="dashboard-welcome"><div><div className="eyebrow">YOUR PERSONAL WORKSPACE</div><h1>Welcome back, {user?.displayName?.split(" ")[0]||"student"}.</h1><p>Make today a productive one. Your academic space is ready.</p></div><div className="verified-chip"><ShieldCheck size={17}/> Verified account</div></div>
    <div className="dashboard-grid">
      <Card className="dashboard-card main-dash"><div className="dash-icon"><NotebookPen/></div><h2>Your notes</h2><p>Keep lecture notes, project ideas and important thoughts organized in one place.</p><Link to="/notes"><Button>Open my notes <ArrowRight size={17}/></Button></Link></Card>
      <Card className="dashboard-card side-dash"><div className="eyebrow">A SIMPLE ROUTINE</div><h3>Capture an idea.</h3><p>Write it down now. Find it whenever you need it.</p><Link to="/notes"><Button variant="outline"><Plus size={17}/> Create a note</Button></Link></Card>
    </div>
    <div className="privacy-banner"><ShieldCheck/><div><b>Your workspace is private.</b><span>Only you can access notes saved to your account.</span></div></div>
  </div>;
}