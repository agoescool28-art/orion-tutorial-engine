import React from 'react';
import {AbsoluteFill,interpolate,useCurrentFrame,Sequence,staticFile,Audio,OffthreadVideo} from 'remotion';
import {ExcelWorkspace} from './components/ExcelWorkspace';
import {ActionCursor} from './components/ActionCursor';
import {TutorialStep} from './components/TutorialStep';

const steps=[
 {from:0,duration:150,n:'01',eyebrow:'PERSIAPAN DATA',title:'Mulai dari database yang rapi.',detail:'Satukan identitas peserta dalam satu tabel. Setiap baris mewakili satu orang.'},
 {from:150,duration:210,n:'02',eyebrow:'PILIH DATA',title:'Pilih baris yang akan digunakan.',detail:'Perhatikan ID, nama, kategori, dan foto. Data yang konsisten membuat proses otomatis lebih aman.'},
 {from:360,duration:240,n:'03',eyebrow:'HUBUNGKAN FORMULA',title:'Tarik informasi ke template.',detail:'Gunakan formula pencarian untuk mengambil data berdasarkan ID peserta.'},
 {from:600,duration:240,n:'04',eyebrow:'HASIL OTOMATIS',title:'Satu template, banyak identitas.',detail:'Ubah ID pilihan. Informasi pada kartu ikut berubah tanpa mengetik ulang.'}
];
export const ORIONTutorialV2:React.FC=()=>{
 const f=useCurrentFrame();
 const progress=interpolate(f,[0,1080],[0,100],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const pulse=interpolate(f%60,[0,30,60],[.96,1,.96]);
 return <AbsoluteFill style={{background:'#0d1713',fontFamily:'Arial',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 12%,#285541 0%,#0d1713 66%)'}}/>
  <div style={{position:'absolute',top:76,left:64,right:64,display:'flex',justifyContent:'space-between',alignItems:'center',color:'#e9f1ec'}}>
   <div style={{fontSize:23,fontWeight:900,letterSpacing:4}}>ORION <span style={{color:'#f4c84a'}}>TUTORIAL</span></div>
   <div style={{fontSize:17,letterSpacing:2,color:'#9db3a6'}}>FIELD GUIDE · 01</div>
  </div>
  <div style={{position:'absolute',top:132,left:64,right:64,height:7,background:'#ffffff26',borderRadius:8,overflow:'hidden'}}><div style={{height:'100%',width:progress+'%',background:'#f4c84a'}}/></div>
  <div style={{position:'absolute',left:42,right:42,top:210,height:1010,transform:`scale(${pulse})`,transformOrigin:'top center'}}><ExcelWorkspace/></div>
  <ActionCursor startFrame={130} points={[{x:260,y:480},{x:490,y:575},{x:700,y:870},{x:420,y:1080},{x:760,y:1080}]} stepFrames={52}/>
  {steps.map(s=><Sequence key={s.n} from={s.from} durationInFrames={s.duration}><TutorialStep number={s.n} eyebrow={s.eyebrow} title={s.title} detail={s.detail}/></Sequence>)}
  <div style={{position:'absolute',bottom:38,left:64,right:64,display:'flex',justifyContent:'space-between',color:'#82978b',fontSize:15,letterSpacing:2}}><span>ORION CREATIVE · TUTORIAL ENGINE V2.0</span><span>1080 × 1920</span></div>
 </AbsoluteFill>;
};
