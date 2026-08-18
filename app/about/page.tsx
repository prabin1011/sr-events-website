import Link from "next/link";
import {Header} from "../Header";
import {Footer} from "../page";

export const metadata={title:"About"};

export default function About(){
  return <>
    <Header/>
    <main>
      <section className="pageHero"><p className="eyebrow">About SR Events</p><h1>Care in every<br/><em>detail.</em></h1><p>We work closely with our clients to celebrate every moment in life, big and small, and stay beside you through every step.</p></section>
      <section className="content"><h2>Events that feel personal,<br/>never prescribed.</h2><p>Whether it is a birthday, anniversary, wedding or cultural event, we understand that every occasion carries its own meaning. Our role is to listen, shape the vision and coordinate the details with professionalism and care.</p><p>We believe the best celebrations are both beautiful and deeply felt: thoughtful in their design, effortless for guests, and true to the people at their center.</p><br/><Link className="button darkBtn" href="/contact">Meet us in conversation</Link></section>
    </main>
    <Footer/>
  </>
}
