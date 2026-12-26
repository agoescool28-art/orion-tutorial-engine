import React from 'react';
import {interpolate,useCurrentFrame,Easing} from 'remotion';
export const AnimatedCursor: React.FC<{from:{x:number;y:number};to:{x:number;y:number};start:number;duration?:number}> = ({from,to,start,duration=30}) => {
 const f=useCurrentFrame(); const p=Easing.out(Easing.cubic)(interpolate(f,[start,start+duration],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}));
 return <div style={{position:'absolute',left:from.x+(to.x-from.x)*p,top:from.y+(to.y-from.y)*p,width:30,height:30,borderRadius:'50%',background:'#ffcf33',border:'5px solid white',boxShadow:'0 4px 18px rgba(0,0,0,.4)',zIndex:20}}/>;
};
