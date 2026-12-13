import React from 'react';
import {SiteLink} from './SiteLink';
import {PhotoFrame} from './PhotoFrame';
import {useShowroom} from '../state/ShowroomContext';
import {whatsappMessageURL} from '../lib/leads';

// Cars the admin marks "Coming soon". They have no car page yet, so each card asks SAM on WhatsApp instead.
export function ComingSoon() {
  const {comingSoonCars: cars = [], site} = useShowroom();
  if (!cars.length) return null;
  const ask = c => whatsappMessageURL(site, `Hello SAM Automobiles. I’m interested in the coming ${[c.year, c.name, c.trim].filter(Boolean).join(' ')}. Please share the expected arrival date and price.`);
  return <section className="section dark coming-soon" aria-labelledby="coming-soon-title">
    <div className="wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Coming soon</p>
          <h2 id="coming-soon-title" data-reveal="">On the way to the showroom</h2>
          <p data-reveal="">Cars arriving at SAM soon. Ask now to hear first about the arrival date and price.</p>
        </div>
      </div>
      <div className="coming-soon-grid">
        {cars.map(c => <article className="coming-soon-card" key={c.id} data-reveal="">
          <div className="coming-soon-photo">
            <PhotoFrame photo={c.photos[0]}/>
            <span className="coming-soon-badge">Coming soon</span>
          </div>
          <h3>{c.name}</h3>
          <p className="car-meta">{[c.year, c.trim].filter(Boolean).join(' · ') || 'Details on request'}</p>
          {c.bestFor && <p className="coming-soon-note">{c.bestFor}</p>}
          <SiteLink className="button" href={ask(c)} target="_blank" rel="noopener">Ask about this car <span className="button-icon" aria-hidden="true">↗</span></SiteLink>
        </article>)}
      </div>
    </div>
  </section>;
}
