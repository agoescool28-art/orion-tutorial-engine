import React from 'react';
import {AbsoluteFill,interpolate,useCurrentFrame,Sequence} from 'remotion';
import {ExcelWorkspace} from './components/ExcelWorkspace';
import {ActionCursor} from './components/ActionCursor';
import {TutorialStep} from './components/TutorialStep';

const steps=[
 {from:0,duration:336,n:'01',eyebrow:'KENALI DATA',title:'Mulai dari satu tabel sumber.',detail:'Gunakan ID karyawan sebagai kunci. Nama, departemen, dan gaji tersimpan pada kolom yang terstruktur.'},
 {from:336,duration:336,n:'02',eyebrow:'VLOOKUP',title:'Cari dari kolom paling kiri.',detail:'VLOOKUP memakai nomor indeks kolom untuk menentukan hasil. FALSE meminta kecocokan yang tepat.'},
 {from:672,duration:336,n:'03',eyebrow:'BEDAH FORMULA',title:'Apa arti setiap argumen?',detail:'Nilai dicari, rentang tabel, nomor kolom hasil, lalu tipe pencocokan. Salah hitung indeks bisa mengambil kolom yang keliru.'},
 {from:1008,duration:336,n:'04',eyebrow:'XLOOKUP',title:'Tentukan kolom cari dan hasil.',detail:'XLOOKUP memisahkan lookup_array dan return_array. Tidak perlu menghitung nomor indeks kolom.'},
 {from:1344,duration:336,n:'05',eyebrow:'PILIH YANG TEPAT',title:'Lebih fleksibel, tetapi cek kompatibilitas.',detail:'XLOOKUP mendukung pencarian dua arah dan nilai jika tidak ditemukan. VLOOKUP tetap berguna untuk file Excel versi lama.'}
];
export const ORIONTutorialV2:React.FC=()=>{
 const f=useCurrentFrame();
 const progress=interpolate(f,[0,1680],[0,100],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const pulse=interpolate(f%72,[0,36,72],[.985,1,.985]);
 return <AbsoluteFill style={{background:'#0d1713',fontFamily:'Arial',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 12%,#285541 0%,#0d1713 66%)'}}/>
  <div style={{position:'absolute',top:58,left:64,right:64,display:'flex',justifyContent:'space-between',alignItems:'center',color:'#e9f1ec'}}>
   <div style={{fontSize:23,fontWeight:900,letterSpacing:4}}>ORION <span style={{color:'#f4c84a'}}>TUTORIAL</span></div>
   <div style={{fontSize:17,letterSpacing:2,color:'#9db3a6'}}>EXCEL · LOOKUP LAB</div>
  </div>
  <div style={{position:'absolute',top:112,left:64,right:64,height:7,background:'#ffffff26',borderRadius:8,overflow:'hidden'}}><div style={{height:'100%',width:progress+'%',background:'#f4c84a'}}/></div>
  <div style={{position:'absolute',left:42,right:42,top:170,height:1030,transform:`scale(${pulse})`,transformOrigin:'top center'}}><ExcelWorkspace/></div>
  <ActionCursor startFrame={90} points={[{x:260,y:420},{x:480,y:520},{x:700,y:770},{x:420,y:950},{x:760,y:950}]} stepFrames={72}/>
  {steps.map(s=><Sequence key={s.n} from={s.from} durationInFrames={s.duration}><TutorialStep number={s.n} eyebrow={s.eyebrow} title={s.title} detail={s.detail}/></Sequence>)}
  <div style={{position:'absolute',bottom:30,left:64,right:64,display:'flex',justifyContent:'space-between',color:'#82978b',fontSize:15,letterSpacing:2}}><span>ORION CREATIVE · TUTORIAL ENGINE V2.1</span><span>1080 × 1920 · 30 FPS</span></div>
 </AbsoluteFill>;
};
