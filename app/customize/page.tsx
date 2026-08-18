import Link from "next/link";
import {Header} from "../Header";
import {Footer} from "../page";
import {CustomizationEngine} from "./CustomizationEngine";

export const metadata={title:"Customize Event"};

export default function Customize(){
  return <>
    <Header/>
    <main>
      <section className="customHero">
        <img src="https://assets.zyrosite.com/AQEZD5p4RbtGqEZv/dsc05791-YrDJvgoGJJC54gGx.jpg" alt="SR Events hall design inspiration"/>
        <div className="customHeroCopy">
          <p className="eyebrow">Live event planner</p>
          <h1>Build your<br/><em>event room.</em></h1>
          <p>Choose a pack, location, snacks, desserts and menu style. The presentation below updates as you shape the celebration.</p>
          <Link className="button light" href="/contact">Share this vision</Link>
        </div>
      </section>
      <CustomizationEngine/>
    </main>
    <Footer/>
  </>
}
