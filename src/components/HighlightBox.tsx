import React from 'react';
import {interpolate,useCurrentFrame} from 'remotion';
export const HighlightBox: React.FC<{x:number;y:number;width:number;height:number;start:number}> = ({x,y,width,height,start}) => {
 const f=useCurrentFrame(); const opacity=interpolate(f,[start,start+8,start+90],[0,1,.9],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <div style={{position:'absolute',left:x,top:y,width,height,opacity,border:'5px solid #ffd447',borderRadius:14,boxShadow:'0 0 0 9999px rgba(8,18,14,.12)',pointerEvents:'none'}}/>;
};
