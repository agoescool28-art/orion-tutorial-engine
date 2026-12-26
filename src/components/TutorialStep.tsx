import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
export const TutorialStep: React.FC<{number:string;eyebrow:string;title:string;detail:string;accent?:string}> = ({number,eyebrow,title,detail,accent='#f4c84a'}) => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const enter=spring({frame:f,fps,config:{damping:16,stiffness:110}});
 const opacity=interpolate(f,[0,8],[0,1],{extrapolateRight:'clamp'});
 return <div style={{position:'absolute',left:64,right:64,bottom:118,opacity,transform:`translateY(${(1-enter)*38}px)`,color:'#fff'}}>
  <div style={{display:'flex',alignItems:'center',gap:16}}>
   <div style={{width:58,height:58,borderRadius:18,background:accent,color:'#102019',fontSize:28,fontWeight:900,display:'grid',placeItems:'center'}}>{number}</div>
   <div style={{fontSize:21,fontWeight:800,letterSpacing:4,color:accent}}>{eyebrow}</div>
  </div>
  <div style={{fontSize:48,fontWeight:850,lineHeight:1.08,marginTop:20,maxWidth:900}}>{title}</div>
  <div style={{fontSize:27,lineHeight:1.35,marginTop:16,color:'#dce8e1',maxWidth:900}}>{detail}</div>
 </div>;
};
