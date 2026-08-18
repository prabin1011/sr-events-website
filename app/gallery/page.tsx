import {Header} from "../Header";
import {Footer} from "../page";

const b="https://assets.zyrosite.com/AQEZD5p4RbtGqEZv/";
const shots=["img_9865-YanJ8KW0BDUXKwJb.JPG","brown-and-peach-photo-collage-fashion-show-exhibition-invitation-5-m7Vb4XLMEEHyv66b.png","dsc05787-AE0rkQ5GGbUnpa61.jpg","dsc_8713-dJobkQe7RqIK0QW8.JPG","4n4a0379-ALpPkyBZr9u64Pjj.jpg","dsc_7699-m5Kn9JWrRyuZ699d.JPG"];

export const metadata={title:"Portfolio"};

export default function Gallery(){
  return <>
    <Header/>
    <main>
      <section className="pageHero"><p className="eyebrow">Selected work</p><h1>Memories,<br/><em>made visible.</em></h1><p>A curated look at celebrations brought to life by SR Events.</p></section>
      <section className="content galleryGrid">{shots.map((s,i)=><img key={s} loading={i>1?"lazy":"eager"} src={b+s} alt={`SR Events celebration design ${i+1}`}/>)}</section>
    </main>
    <Footer/>
  </>
}
