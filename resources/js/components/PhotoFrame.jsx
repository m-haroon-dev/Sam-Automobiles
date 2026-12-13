import React from 'react';
import {photoPosition,photoSrcset} from '../lib/data';
// Stock status shown as a badge over the photo.
const STATUS_LABELS={available:'In stock',sold:'Sold',coming_soon:'Coming soon'};
export function PhotoFrame({photo,priority=false,eager=false,sold=false,status=null,className=''}){
 if(!photo)return null;const width=photo.srcWidth||photo.width,state=status||(sold?'sold':null),label=STATUS_LABELS[state];
 // The photo is always shown whole; a blurred copy of it fills any space the frame has left over.
 return <span className={'car-image-frame '+className}><span className="photo-backdrop" aria-hidden="true" style={{backgroundImage:'url("'+(photo.small||photo.medium||photo.src)+'")'}}/><picture><source media="(max-width:767px)" srcSet={photoSrcset(photo).split(',').slice(0,2).join(',')} sizes="82vw"/><img src={photo.medium} srcSet={photoSrcset(photo)} sizes="(max-width:767px) calc(100vw - 40px), (max-width:1199px) 45vw, 33vw" width={width} height={Math.round(width*photo.height/photo.width)} alt={photo.alt} loading={priority||eager?'eager':'lazy'} fetchPriority={priority?'high':eager?'low':undefined} decoding="async" style={{objectPosition:photoPosition(photo)}}/></picture>{label&&<span className={'status-badge status-'+state} data-status-badge=""><span className="status-dot" aria-hidden="true"/>{label}</span>}<span className="photo-caption" data-photo-caption="" hidden={!photo.representative}>Representative image</span></span>;
}
