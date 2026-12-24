import {useEffect,useState} from 'react';
import {heroSlides} from '../lib/slides';
import './LuxuryHero.css';
import {text} from '../lib/store';
import {Link} from 'react-router-dom';

export default function LuxuryHero(){
  const slides=heroSlides();
  const [current,setCurrent]=useState(0);
  const seconds=Math.min(5,Math.max(3,Number(text.hero_interval)||4));
  useEffect(()=>{
    if(slides.length<2)return;
    const timer=window.setTimeout(()=>setCurrent((current+1)%slides.length),seconds*1000);
    return()=>window.clearTimeout(timer);
  },[current,slides.length,seconds]);
  return <section className="ravan-editorial-hero" aria-labelledby="hero-title">
    <div className="ravan-editorial-hero__photograph">
      {slides.map((slide,index)=><picture key={index+slide.image} className={'hero-slide'+(index===current?' is-active':'')} aria-hidden={index!==current}>
        <source media="(max-width: 760px)" srcSet={slide.mobile||slide.image}/>
        <img src={slide.image} width="2172" height="724" alt="" decoding="async"/>
      </picture>)}
      {slides.length>1&&<div className="hero-dots">{slides.map((slide,index)=><button type="button" key={index} aria-label={'Show slide '+(index+1)} aria-current={index===current} onClick={()=>setCurrent(index)}/>)}</div>}
    </div>
    <div className="ravan-editorial-hero__content">
      <h1 id="hero-title">{text.hero_title}<br/><em>{text.hero_accent}</em></h1>
      <p>{text.hero_text}</p>
      <Link to="/#categories">{text.hero_button}</Link>
    </div>
  </section>;
}
