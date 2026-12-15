import { ArrowRight, BookOpen, Cloud, LockKeyhole, ShieldCheck, Sparkles, NotebookPen, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";
import { Card } from "../components/ui/Card";

export default function Home() {
  const { user } = useAuth();
  return <div className="home-page">
    <section className="hero section-wrap">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={15}/> YOUR IDEAS DESERVE A BETTER SPACE</div>
        <h1>Think clearly.<br/><span>Study smarter.</span></h1>
        <p className="hero-description">Your personal academic workspace. Keep class notes, organize important ideas and focus on learning — all in one calm, private place.</p>
        <div className="hero-actions">
          <Link to={user?.emailVerified?"/dashboard":"/register"}><Button size="lg">{user?.emailVerified?"Open workspace":"Create free account"} <ArrowRight size={18}/></Button></Link>
          <Link to="/login"><Button variant="outline" size="lg">Sign in</Button></Link>
        </div>
        <div className="trust-line"><ShieldCheck size={18}/> Designed for verified <strong>@ac.bd</strong> student accounts</div>
      </div>
      <div className="hero-art" aria-label="Workspace preview">
        <div className="art-glow"></div>
        <div className="preview-window">
          <div className="preview-top"><div className="window-dots"><i/><i/><i/></div><span>MY WORKSPACE</span><span className="preview-pill">Personal</span></div>
          <div className="preview-body">
            <div className="preview-welcome"><div><small>YOUR STUDY SPACE</small><h3>Welcome back, student.</h3><p>Make today a productive one.</p></div><div className="preview-avatar"><BookOpen size={24}/></div></div>
            <div className="preview-stat"><div><small>YOUR NOTES</small><b>Stay organized.</b></div><NotebookPen size={24}/></div>
            <div className="preview-note"><div className="note-icon blue"><BookOpen/></div><div><b>Lecture notes</b><small>Ideas from your classes</small></div><ArrowRight size={16}/></div>
            <div className="preview-note"><div className="note-icon violet"><Lightbulb/></div><div><b>Project ideas</b><small>Plans worth remembering</small></div><ArrowRight size={16}/></div>
            <div className="preview-note"><div className="note-icon green"><Cloud/></div><div><b>Saved in the cloud</b><small>Your notes, available when you return</small></div></div>
          </div>
        </div>
        <div className="floating-tag"><span className="tag-check"><ShieldCheck size={16}/></span><span><b>Private by design</b><small>Your space, your notes</small></span></div>
      </div>
    </section>
    <section className="features section-wrap">
      <div className="section-heading"><div className="eyebrow">BUILT AROUND YOUR STUDIES</div><h2>Everything in its right place.</h2><p>Less clutter. More focus. A dependable space for your academic life.</p></div>
      <div className="feature-grid">
        <Card className="feature-card"><div className="feature-icon blue"><NotebookPen/></div><h3>Organized notes</h3><p>Create, edit and manage class notes in one simple workspace.</p></Card>
        <Card className="feature-card"><div className="feature-icon violet"><LockKeyhole/></div><h3>Private access</h3><p>Your workspace is protected by verified institutional email.</p></Card>
        <Card className="feature-card"><div className="feature-icon green"><Cloud/></div><h3>Cloud saved</h3><p>Your notes are stored securely and linked to your account.</p></Card>
      </div>
    </section>
    <section className="bottom-cta section-wrap"><div><div className="eyebrow">MAKE ROOM FOR YOUR IDEAS</div><h2>A little more organized.<br/>A lot more focused.</h2></div><Link to="/register"><Button size="lg">Get started <ArrowRight size={18}/></Button></Link></section>
  </div>;
}