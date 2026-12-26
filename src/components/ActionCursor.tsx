import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Point = {x:number;y:number};
export const ActionCursor: React.FC<{points:Point[];startFrame:number;stepFrames?:number}> = ({points,startFrame,stepFrames=42}) => {
 const frame=useCurrentFrame(); const {fps}=useVideoConfig();
 const local=Math.max(0,frame-startFrame); const index=Math.min(points.length-1,Math.floor(local/stepFrames));
 const from=points[index]; const to=points[Math.min(index+1,points.length-1)];
 const p=spring({frame:local%stepFrames,fps,config:{damping:14,stiffness:100,mass:.6}});
 if(!from) return null;
 const x=from.x+(to.x-from.x)*p; const y=from.y+(to.y-from.y)*p;
 const click=local%stepFrames>stepFrames-8;
 return <div style={{position:'absolute',left:x,top:y,zIndex:30,pointerEvents:'none',transform:'translate(-4px,-4px)'}}>
  <div style={{width:28,height:28,borderRadius:'50%',background:'#ffcf33',border:'4px solid #fff',boxShadow:'0 4px 16px #0008',transform:click?'scale(.72)':'scale(1)',transition:'transform 80ms'}}/>
  <div style={{position:'absolute',width:54,height:54,border:'3px solid #ffcf33',borderRadius:'50%',left:-13,top:-13,opacity:click?1:0,transform:click?'scale(1)':'scale(.6)'}}/>
 </div>;
};
