import Link from "next/link";
import {Header} from "../Header";
import {Footer} from "../page";

export const metadata={title:"Services"};

export default function Services(){
  return <>
    <Header/>
    <main>
      <section className="pageHero"><p className="eyebrow">Event planning & design</p><h1>Made around<br/><em>your moment.</em></h1><p>Curated designs, clear coordination and experienced execution for celebrations of every scale.</p></section>
      <section className="content serviceRows"><article><span>01</span><h3>Weddings</h3><p>Creative direction, vendor coordination and event-day management shaped around your story.</p></article><article><span>02</span><h3>Birthdays & anniversaries</h3><p>Milestone celebrations with a distinct visual point of view and every practical detail considered.</p></article><article><span>03</span><h3>Cultural & family events</h3><p>Meaningful occasions planned with respect for tradition, family and the unique requirements of your celebration.</p></article><article><span>04</span><h3>Custom experiences</h3><p>Have something else in mind? No event is too big or small. Start with a conversation and we will explore what is possible.</p></article><br/><Link className="button darkBtn" href="/contact">Discuss your event</Link></section>
    </main>
    <Footer/>
  </>
}
