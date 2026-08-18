"use client";
import Link from "next/link";
import {useState} from "react";

export function Header(){
  const [open,setOpen]=useState(false);
  return <header className="nav">
    <Link href="/" className="brand" aria-label="SR Events home"><span>SR</span> EVENTS</Link>
    <nav aria-label="Primary navigation">
      <Link href="/about">About</Link>
      <Link href="/services">Services</Link>
      <Link href="/gallery">Portfolio</Link>
      <Link href="/customize">Customize</Link>
    </nav>
    <Link className="navCta" href="/contact">Begin a conversation</Link>
    <button className="menuButton" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</button>
    <div id="mobile-menu" className={`mobileMenu ${open?"open":""}`} aria-hidden={!open}>
      <p>Explore SR Events</p>
      <Link onClick={()=>setOpen(false)} href="/">Home</Link>
      <Link onClick={()=>setOpen(false)} href="/about">About</Link>
      <Link onClick={()=>setOpen(false)} href="/services">Services</Link>
      <Link onClick={()=>setOpen(false)} href="/gallery">Portfolio</Link>
      <Link onClick={()=>setOpen(false)} href="/customize">Customize</Link>
      <Link onClick={()=>setOpen(false)} href="/contact">Start your event <span>-&gt;</span></Link>
    </div>
  </header>
}
