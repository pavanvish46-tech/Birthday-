import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Music2, Volume2, Heart, Sparkles, RotateCcw } from "lucide-react";
import "./style.css";

const scenes = [
  { id:"intro", eyebrow:"A LITTLE CELEBRATION", title:<>A day for<br/><em>someone special.</em></>, copy:"A few photographs, a lot of memories, and one very special birthday.", button:"Open your surprise" },
  { id:"hero", eyebrow:"TODAY IS ALL ABOUT YOU", title:<>Happy Birthday,<br/><em>Pankaj Chachu!</em></>, copy:"Wishing you a year filled with good health, peaceful days, big smiles and countless reasons to celebrate.", image:"./photos/02-pankaj-formal.png", button:"See your memories" },
  { id:"portrait", eyebrow:"01 / THE PERSON OF THE DAY", title:<>Some people are<br/><em>one of a kind.</em></>, copy:"A little appreciation for the person we are celebrating today.", photos:[
    ["./photos/01-pankaj-younger.png","A timeless classic"],["./photos/02-pankaj-formal.png","Always effortlessly elegant"]
  ], button:"Continue to the journey" },
  { id:"couple", eyebrow:"02 / A BEAUTIFUL JOURNEY", title:<>Two hearts.<br/><em>Many memories.</em></>, copy:"A collection of moments that deserve their own little corner. May the laughter and togetherness keep growing.", photos:[
    ["./photos/03-wedding-couple-1.png","The beginning of forever"],["./photos/04-wedding-couple-2.png","A moment, a lifetime"],["./photos/05-couple-moment-1.png","The little moments matter"],["./photos/06-couple-moment-2.png","Side by side"],["./photos/07-wedding-stage.jpg","A day worth remembering"]
  ], button:"See family moments" },
  { id:"family", eyebrow:"03 / FAMILY FRAMES", title:<>Your people make<br/><em>life beautiful.</em></>, copy:"Family is made of little moments that turn into the biggest memories.", photos:[
    ["./photos/08-celebration-memory.jpg","Good people. Good memories"],["./photos/09-family-memory.png","Family, all in one frame"],["./photos/10-family-portrait.jpg","A little piece of our story"]
  ], button:"A note from me" },
  { id:"letter", eyebrow:"04 / A NOTE FROM THE HEART", title:<>Dear Pankaj<br/><em>Chachu,</em></>, copy:"Bas itna kehna hai ki aap hum sabke liye bahut special ho. Aapki life ka har naya saal khushiyon, achhi sehat, sukoon aur naye experiences se bhara rahe. Hamesha aise hi haste rahiye, apne loved ones ke saath khoobsurat memories banate rahiye, aur jo bhi dreams hain woh poore hon. Thank you for being you. Bahut saara pyaar aur best wishes — aapka, Pawan.", button:"Make a birthday wish" },
  { id:"cake", eyebrow:"05 / MAKE A WISH", title:<>One more year.<br/><em>More reasons to smile.</em></>, copy:"Tap the cake to blow out the candles and make a wish.", button:"See your final surprise" },
  { id:"finale", eyebrow:"MADE WITH LOVE · PAWAN", title:<>Happy Birthday,<br/><em>Pankaj Chachu.</em></>, copy:"May life always give you reasons to smile. With lots of love, today and always.", button:"Replay the surprise" }
];

function App(){
  const [index,setIndex]=useState(0), [blown,setBlown]=useState(false), [musicOn,setMusicOn]=useState(false);
  const audio=useRef(null); const scene=scenes[index];
  const next=()=>{ if(index===scenes.length-1){setIndex(0);setBlown(false)} else setIndex(v=>v+1); };
  const prev=()=>setIndex(v=>Math.max(0,v-1));
  const toggleMusic=async()=>{try{if(audio.current.paused){await audio.current.play();setMusicOn(true)}else{audio.current.pause();setMusicOn(false)}}catch{setMusicOn(false)}};
  return <main className="app">
    <audio ref={audio} loop src="./music/birthday-song.mp3"/>
    <button className="music-control" onClick={toggleMusic}>{musicOn?<Volume2 size={16}/>:<Music2 size={16}/>}<span>{musicOn?"Music on":"Play music"}</span></button>
    <div className="progress"><span style={{width:`${((index+1)/scenes.length)*100}%`}}/></div>
    <AnimatePresence mode="wait">
      <motion.section key={scene.id} className={`scene scene-${scene.id}`} initial={{opacity:0,scale:.97,y:18,filter:"blur(8px)"}} animate={{opacity:1,scale:1,y:0,filter:"blur(0px)"}} exit={{opacity:0,scale:1.025,y:-16,filter:"blur(7px)"}} transition={{duration:.48,ease:[.22,.8,.25,1]}}>
        <div className="scene-inner">
          <p className="eyebrow">{scene.eyebrow}</p>
          <div className="scene-copy">
            {scene.id==="letter" && <Heart className="heart" size={22}/>}
            {scene.id==="finale" && <Sparkles className="heart" size={24}/>}
            <h1>{scene.title}</h1><p className="copy">{scene.copy}</p>
          </div>
          {scene.image && <div className="hero-frame"><img src={scene.image} alt="Pankaj Chachu"/></div>}
          {scene.photos && <div className={`photo-grid grid-${scene.id}`}>{scene.photos.map(([src,caption],i)=><figure className="memory-card" key={src}><div className="image-mat"><img src={src} alt={caption} loading="eager"/></div><figcaption>{caption}</figcaption></figure>)}</div>}
          {scene.id==="cake" && <button className={`cake ${blown?"blown":""}`} onClick={()=>setBlown(v=>!v)} aria-label="Blow out birthday candles"><div className="flames"><i/><i/><i/></div><div className="candles"><b/><b/><b/></div><div className="icing"/><div className="cake-body"><span>Happy Birthday</span></div><div className="plate"/></button>}
          {scene.id==="cake" && <p className="cake-note">{blown?"Wish made. Sending it your way ✨":"Tap the cake to blow out the candles"}</p>}
          <div className="actions">
            {index>0 && <button className="back-button" onClick={prev}><ArrowLeft size={15}/> Back</button>}
            <button className="next-button" onClick={next}>{index===scenes.length-1?"Replay surprise":scene.button}<ArrowRight size={16}/></button>
          </div>
          <div className="scene-footer"><span>PANKAJ · THE BIRTHDAY EDITION</span><span>{String(index+1).padStart(2,"0")} / {String(scenes.length).padStart(2,"0")}</span></div>
        </div>
      </motion.section>
    </AnimatePresence>
  </main>;
}
createRoot(document.getElementById("root")).render(<App/>);
