import {SiteLink} from './SiteLink';
import React,{useRef} from 'react';
import {gsap} from 'gsap';
import {useGSAP} from '@gsap/react';
import {initCatalogueCarousel} from '../motion/catalogue-carousel';
import {initCatalogueAutoplay} from '../motion/catalogue-autoplay';
import {useShowroom} from '../state/ShowroomContext';
import {Icon} from './Icon';
import {CarCard} from './CarCard';
gsap.registerPlugin(useGSAP);
export function FeaturedCarousel(){
 const {featuredCars:cars}=useShowroom(),root=useRef(null);
 useGSAP(()=>{if(!root.current||!cars.length)return;const controller=initCatalogueCarousel(root.current,{gsap});const stopAutoplay=initCatalogueAutoplay(root.current,controller);return()=>{stopAutoplay();controller.destroy();};},{scope:root,dependencies:[cars.map(c=>c.id).join(',')],revertOnUpdate:true});
 if(!cars.length)return <div className="empty-state"><h3>The current collection</h3><p>Contact SAM to ask which cars are available.</p><SiteLink className="text-link" href="/inventory/">View inventory</SiteLink></div>;
 return <div ref={root} className="catalogue-stage" data-catalogue-stage="" data-autoplay="off" role="region" aria-roledescription="carousel" aria-label="Available cars" aria-describedby="catalogue-instructions" tabIndex="0"><p id="catalogue-instructions" className="sr-only">Use the arrow buttons or left and right arrow keys to browse. You can also swipe, drag, or select a side car. The cars move on by themselves every few seconds and pause while you point at, touch or focus the carousel.</p><div className="catalogue-stage-viewport" data-catalogue-viewport="">{cars.map((c,i)=><article className={'catalogue-slide'+(i===0?' is-centre':'')} key={c.id} data-catalogue-car={c.id} data-car-id={c.id} role="group" aria-roledescription="slide" aria-label={(i+1)+' of '+cars.length}><div data-stage-content=""><CarCard car={c} heading="h3" reveal={false} eager/></div><button className="stage-select" type="button" data-stage-select="" hidden aria-label={'Centre '+c.name+' '+(c.year||'')}><span className="sr-only">Centre this car</span></button></article>)}</div><div className="stage-controls" data-stage-controls="" hidden><div className="stage-position"><p className="stage-counter" role="status" aria-live="polite" aria-atomic="true"><span className="sr-only">Car </span><span data-stage-current="">01</span><span aria-hidden="true"> / </span><span className="sr-only"> of </span><span data-stage-total="">{String(cars.length).padStart(2,'0')}</span></p><div className="stage-progress" data-stage-progress="" role="progressbar" aria-label="Catalogue position" aria-valuemin="1" aria-valuemax={cars.length} aria-valuenow="1"><span data-stage-fill="" style={{transform:'scaleX('+1/cars.length+')'}}/></div></div><div className="stage-arrows"><button className="circle-button" data-stage-prev="" type="button" aria-label="Previous car"><Icon name="left"/></button><button className="circle-button" data-stage-next="" type="button" aria-label="Next car"><Icon name="right"/></button></div></div></div>;
}
