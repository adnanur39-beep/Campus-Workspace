import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { Card } from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { NotebookPen, Plus, Save, Trash2, X, Pencil, Search } from "lucide-react";

export default function Notes(){
  const {user}=useAuth();const [notes,setNotes]=useState([]);const [title,setTitle]=useState("");const [content,setContent]=useState("");
  const [editing,setEditing]=useState(null);const [search,setSearch]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);
  useEffect(()=>{
    if(!user)return;
    const q=query(collection(db,"notes"),where("userId","==",user.uid),orderBy("createdAt","desc"));
    return onSnapshot(q,s=>setNotes(s.docs.map(d=>({id:d.id,...d.data()}))),e=>setError(e.message));
  },[user]);
  function reset(){setTitle("");setContent("");setEditing(null);}
  async function save(e){
    e.preventDefault();setError("");
    if(!title.trim()||!content.trim()){setError("Please enter both a title and note content.");return;}
    setBusy(true);
    try{
      if(editing) await updateDoc(doc(db,"notes",editing),{title:title.trim(),content:content.trim()});
      else await addDoc(collection(db,"notes"),{title:title.trim(),content:content.trim(),userId:user.uid,createdAt:serverTimestamp()});
      reset();
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }
  function edit(note){setEditing(note.id);setTitle(note.title);setContent(note.content);window.scrollTo({top:0,behavior:"smooth"});}
  async function remove(id){if(!window.confirm("Delete this note permanently?"))return;try{await deleteDoc(doc(db,"notes",id));}catch(e){setError(e.message);}}
  const filtered=notes.filter(n=>(n.title+" "+n.content).toLowerCase().includes(search.toLowerCase()));
  return <div className="notes-page section-wrap">
    <div className="page-heading"><div><div className="eyebrow">YOUR PERSONAL LIBRARY</div><h1>My notes</h1><p>Capture ideas, organize learning and keep everything close.</p></div><div className="note-count">{notes.length} {notes.length===1?"note":"notes"}</div></div>
    <Card className="note-editor"><div className="editor-title"><div className="dash-icon"><NotebookPen/></div><div><h2>{editing?"Edit note":"Create a note"}</h2><p>Only you can see the notes you save.</p></div></div>
      {error&&<div className="alert alert-error">{error}</div>}
      <form onSubmit={save} className="form-stack"><label>Title<Input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Data Structures — Linked Lists" required/></label><label>Content<textarea className="field textarea" value={content} onChange={e=>setContent(e.target.value)} placeholder="Write your thoughts, lecture notes or ideas…" rows={5} required/></label><div className="editor-actions"><Button type="submit" disabled={busy}>{editing?<Save size={17}/>:<Plus size={17}/>} {busy?"Saving…":editing?"Save changes":"Save note"}</Button>{editing&&<Button type="button" variant="outline" onClick={reset}><X size={17}/> Cancel</Button>}</div></form>
    </Card>
    <div className="notes-toolbar"><h2>Saved notes</h2><div className="search-box"><Search size={17}/><Input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search your notes…"/></div></div>
    {filtered.length===0?<Card className="empty-state"><div className="empty-icon"><NotebookPen/></div><h3>{search?"No matching notes":"Your notes will appear here"}</h3><p>{search?"Try another search term.":"Create your first note using the form above."}</p></Card>:<div className="notes-grid">{filtered.map(note=><Card className="saved-note" key={note.id}><div className="saved-note-top"><span className="note-label">PERSONAL NOTE</span><div className="note-actions"><button onClick={()=>edit(note)} aria-label="Edit note"><Pencil size={17}/></button><button onClick={()=>remove(note.id)} aria-label="Delete note"><Trash2 size={17}/></button></div></div><h3>{note.title}</h3><p>{note.content}</p><small>{note.createdAt?.toDate?note.createdAt.toDate().toLocaleString():"Just now"}</small></Card>)}</div>}
  </div>;
}