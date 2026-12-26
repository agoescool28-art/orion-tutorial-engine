import React from 'react';
import {AbsoluteFill,interpolate,Sequence,useCurrentFrame,useVideoConfig,Easing} from 'remotion';
import {ScreenMockup} from './components/ScreenMockup';
import {HighlightBox} from './components/HighlightBox';
import {AnimatedCursor} from './components/AnimatedCursor';

const Caption: React.FC<{title:string;body:string}> = ({title,body}) => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const opacity=interpolate(f,[0,12,fps*3.4,fps*4],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const y=interpolate(f,[0,18],[38,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.quad)});
 return <div style={{position:'absolute',left:72,right:72,bottom:120,opacity,transform:`translateY(${y}px)`,color:'white'}}><div style={{fontSize:25,fontWeight:800,letterSpacing:4,color:'#ffd447'}}>{title}</div><div style={{fontSize:42,lineHeight:1.15,fontWeight:750,marginTop:16,textShadow:'0 4px 20px rgba(0,0,0,.35)'}}>{body}</div></div>;
};
export const ORIONTutorialDemo: React.FC = () => {
 const f=useCurrentFrame();
 const scale=interpolate(f,[0,90,240,480,720],[.9,1,1.05,1.08,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:'#101916',fontFamily:'Arial',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(circle at 50% 20%,#244c3c 0%,#101916 68%)'}}/>
  <div style={{position:'absolute',top:90,left:72,right:72,height:8,background:'rgba(255,255,255,.18)',borderRadius:8}}><div style={{height:'100%',width:`${f/720*100}%`,background:'#ffd447',borderRadius:8}}/></div>
  <div style={{position:'absolute',top:180,left:58,right:58,height:1030,transform:`scale(${scale})`,transformOrigin:'center top'}}><ScreenMockup/></div>
  <Sequence from={0} durationInFrames={90}><Caption title="ORION TUTORIAL" body="Dari proses manual menjadi otomatis."/></Sequence>
  <Sequence from={90} durationInFrames={150}><Caption title="LANGKAH 01 · DATABASE" body="Susun data peserta dalam tabel yang rapi."/></Sequence>
  <Sequence from={240} durationInFrames={240}><Caption title="LANGKAH 02 · FORMULA" body="Hubungkan data agar kartu berubah otomatis."/></Sequence>
  <Sequence from={480} durationInFrames={240}><Caption title="HASIL AKHIR" body="Satu template. Banyak kartu peserta."/></Sequence>
  <HighlightBox x={250} y={560} width={580} height={175} start={115}/>
  <AnimatedCursor from={{x:170,y:520}} to={{x:320,y:620}} start={100}/>
  <div style={{position:'absolute',bottom:48,left:72,color:'rgba(255,255,255,.55)',fontSize:18,letterSpacing:3}}>ORION CREATIVE · TUTORIAL ENGINE V1.0</div>
 </AbsoluteFill>;
};
