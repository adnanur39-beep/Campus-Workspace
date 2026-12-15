import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
export default function NotFound(){return <div className="not-found"><div className="eyebrow">404 — PAGE NOT FOUND</div><h1>This page wandered off.</h1><p>The address may be incorrect, or the page may have moved.</p><Link to="/"><Button size="lg">Back to home</Button></Link></div>}