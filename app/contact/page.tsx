import {Header} from "../Header";
import {Footer} from "../page";

export const metadata={title:"Contact"};

export default function Contact(){
  return <>
    <Header/>
    <main>
      <section className="pageHero"><p className="eyebrow">Start your celebration</p><h1>Tell us what<br/><em>you imagine.</em></h1></section>
      <section className="content contactGrid"><div><h2>Let's begin.</h2><p>Share a few details about your event. We will follow up to learn more about your vision and how we can help.</p><p><a href="mailto:sreventplanner.co@gmail.com">sreventplanner.co@gmail.com</a><br/><a href="tel:+18175847179">+1 817 584 7179</a></p></div><form className="form" action="mailto:sreventplanner.co@gmail.com" method="post" encType="text/plain"><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Phone<input type="tel" name="phone" autoComplete="tel"/></label><label>Event type<select name="eventType"><option>Wedding</option><option>Birthday</option><option>Anniversary</option><option>Cultural celebration</option><option>Other</option></select></label><label>Event date<input type="date" name="date"/></label><label>Location<input name="location"/></label><label className="full">Tell us about your event<textarea required name="message"/></label><button className="button darkBtn" type="submit">Send your enquiry</button></form></section>
    </main>
    <Footer/>
  </>
}
