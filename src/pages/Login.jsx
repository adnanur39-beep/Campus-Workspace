import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { signInWithEmailAndPassword, sendEmailVerification, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { isInstitutionalEmail } from "../lib/utils";
import { Card } from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { LockKeyhole } from "lucide-react";

export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  const [params]=useSearchParams(); const navigate=useNavigate();
  async function submit(e) {
    e.preventDefault(); setError("");
    if(!isInstitutionalEmail(email)){setError("Use your institutional email address ending in @ac.bd.");return;}
    setBusy(true);
    try {
      const result=await signInWithEmailAndPassword(auth,email.trim(),password);
      await result.user.reload();
      if(!result.user.emailVerified){await sendEmailVerification(result.user);await signOut(auth);setError("Please verify your email using the link sent to your inbox. A new verification email has been sent.");return;}
      navigate("/dashboard",{replace:true});
    } catch(err){setError(err.code==="auth/invalid-credential"?"Incorrect email or password.":err.message);}
    finally{setBusy(false);}
  }
  return <div className="auth-page"><Card className="auth-card"><div className="auth-icon"><LockKeyhole/></div><div className="auth-heading"><div className="eyebrow">WELCOME BACK</div><h1>Sign in to your space</h1><p>Pick up right where your learning left off.</p></div>{params.get("verify")&&<div className="alert">Email verification is required before you can access your workspace.</div>}{error&&<div className="alert alert-error">{error}</div>}<form onSubmit={submit} className="form-stack"><label>Email address<Input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="student@iiuc.ac.bd" required/></label><label>Password<Input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required/></label><Button type="submit" size="lg" disabled={busy}>{busy?"Signing in…":"Sign in"}</Button></form><p className="auth-switch">New to Campus Workspace? <Link to="/register">Create an account</Link></p></Card></div>;
}