import Link from "next/link";
import {Header} from "./Header";
import {MotionShowcase} from "./MotionShowcase";

const img=(name:string)=>`https://assets.zyrosite.com/AQEZD5p4RbtGqEZv/${name}`;

export default function Home(){
  return <>
    <Header/>
    <main>
      <section className="hero"><img src={img("dsc05791-YrDJvgoGJJC54gGx.jpg")} alt="Elegant celebration designed by SR Events"/><div className="heroShade"/><div className="heroCopy"><p className="eyebrow">Thoughtful events · Connecticut</p><h1>Celebrations,<br/><em>beautifully</em> considered.</h1><p>We transform your vision into a meaningful experience, curated with imagination, managed with care, and remembered long after.</p><div className="actions"><Link className="button light" href="/contact">Plan your event</Link><Link className="textLink" href="/gallery">Explore our work <span>↗</span></Link></div></div><div className="scroll">Scroll to discover <i/></div></section>
      <div className="marquee" aria-label="SR Events values"><div>PERSONAL BY DESIGN <i/> CALM IN THE DETAILS <i/> JOY IN EVERY MOMENT <i/> PERSONAL BY DESIGN <i/> CALM IN THE DETAILS <i/> JOY IN EVERY MOMENT</div></div>
      <section className="intro"><p className="eyebrow dark">We see the whole picture</p><div><h2>Your ideas deserve more than a <em>moodboard.</em></h2><p>You already know how you want your celebration to feel. We turn that feeling into a considered plan, bringing the design, people, timing and tiny details into one beautifully coordinated whole.</p><Link className="arrowLink" href="/about">Meet SR Events →</Link></div></section>
      <section className="assurance"><div className="assuranceImages"><img src={img("dsc_7699-m5Kn9JWrRyuZ699d.JPG")} alt="Celebratory event details by SR Events"/><img src={img("4n4a0379-ALpPkyBZr9u64Pjj.jpg")} alt="A styled celebration by SR Events"/></div><div className="assuranceCopy"><p className="eyebrow dark">What you can count on</p><h2>We've got the details.<br/><em>You keep the moment.</em></h2><ul><li><span>01</span>Planning shaped around your priorities</li><li><span>02</span>A clear partner from first idea to final guest</li><li><span>03</span>Professional coordination when plans change</li><li><span>04</span>A celebration that still feels unmistakably yours</li></ul><Link className="button darkBtn" href="/contact">Tell us what you're planning</Link></div></section>
      <section className="services"><div className="sectionHead"><p className="eyebrow dark">What we create</p><h2>Designed for the way<br/>you want to <em>feel.</em></h2></div><div className="serviceRows"><article><span>01</span><h3>Weddings</h3><p>Personal celebrations shaped around your story, from visual direction through event-day coordination.</p></article><article><span>02</span><h3>Milestones</h3><p>Birthdays, anniversaries and family occasions made distinctive through considered details.</p></article><article><span>03</span><h3>Cultural celebrations</h3><p>Tradition and personal meaning brought together with care, creativity and precise execution.</p></article></div><Link className="button darkBtn" href="/services">Explore services</Link></section>
      <section className="portfolio"><div className="sectionHead"><p className="eyebrow">Selected celebrations</p><h2>Made to be <em>remembered.</em></h2></div><div className="mosaic"><figure className="wide"><img src={img("dsc05787-AE0rkQ5GGbUnpa61.jpg")} alt="Floral event tablescape by SR Events"/></figure><figure className="tall"><img src={img("dsc_8713-dJobkQe7RqIK0QW8.JPG")} alt="Celebration decor by SR Events"/></figure><figure><img src={img("4n4a0379-ALpPkyBZr9u64Pjj.jpg")} alt="Guest table styling by SR Events"/></figure></div><Link className="arrowLink cream" href="/gallery">View the portfolio →</Link></section>
      <section className="process"><p className="eyebrow dark">From idea to occasion</p><h2>A calm, creative process.</h2><ol><li><b>01</b><div><h3>Discover</h3><p>We begin with what matters to you, your vision, traditions, priorities and the feeling you want to create.</p></div></li><li><b>02</b><div><h3>Design & plan</h3><p>We shape the look, coordinate the moving pieces and keep decisions clear and purposeful.</p></div></li><li><b>03</b><div><h3>Celebrate</h3><p>We take charge of the details so you can be fully present for every moment.</p></div></li></ol></section>
      <section className="quote"><blockquote>"SR Events transformed our vision into reality, creating memories we'll cherish forever."</blockquote><p>N. Bhandari · Family celebration</p></section>
      <section className="finalCta"><p className="eyebrow">Your celebration starts here</p><h2>Let's make something<br/><em>unforgettable.</em></h2><Link className="button light" href="/contact">Tell us about your event</Link></section>
      <MotionShowcase/>
    </main>
    <Footer/>
  </>;
}

export function Footer(){
  return <footer>
    <Link href="/" className="brand"><span>SR</span> EVENTS</Link>
    <p>Creating thoughtfully designed celebrations across Connecticut.</p>
    <div><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/gallery">Portfolio</Link><Link href="/customize">Customize</Link><Link href="/contact">Contact</Link></div>
    <div><a href="mailto:sreventplanner.co@gmail.com">sreventplanner.co@gmail.com</a><a href="tel:+18175847179">+1 817 584 7179</a></div>
    <small>© 2026 SR Events. All rights reserved.</small>
  </footer>
}
