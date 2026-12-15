import { useState } from "react";
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { isInstitutionalEmail } from "../lib/utils";
import { Card } from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { UserRoundPlus } from "lucide-react";

export default function Register() {
  const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");
  const [error,setError]=useState("");const [success,setSuccess]=useState("");const [busy,setBusy]=useState(false);
  async function submit(e){
    e.preventDefault();setError("");setSuccess("");
    if(!isInstitutionalEmail(email)){setError("Registration is limited to institutional email addresses ending in @ac.bd.");return;}
    if(password.length<6){setError("Password must be at least 6 characters.");return;}
    setBusy(true);
    try{
      const result=await createUserWithEmailAndPassword(auth,email.trim(),password);
      if(name.trim()) await updateProfile(result.user,{displayName:name.trim()});
      await sendEmailVerification(result.user);
      await signOut(auth);
      setSuccess("Account created! Check your institutional inbox and verify your email before signing in.");
      setName("");setEmail("");setPassword("");
    }catch(err){setError(err.code==="auth/email-already-in-use"?"This email is already registered. Try signing in.":err.message);}
    finally{setBusy(false);}
  }
  return <div className="auth-page"><Card className="auth-card"><div className="auth-icon"><UserRoundPlus/></div><div className="auth-heading"><div className="eyebrow">YOUR STUDY SPACE STARTS HERE</div><h1>Create your account</h1><p>Use your institutional email to get started.</p></div>{error&&<div className="alert alert-error">{error}</div>}{success&&<div className="alert alert-success">{success}</div>}<form onSubmit={submit} className="form-stack"><label>Full name<Input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/></label><label>Institutional email<Input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="student@iiuc.ac.bd" required/></label><label>Password<Input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" minLength={6} required/></label><Button type="submit" size="lg" disabled={busy}>{busy?"Creating account…":"Create account"}</Button></form><p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p></Card></div>;
}