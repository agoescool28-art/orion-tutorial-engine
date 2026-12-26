import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const rows=[['001','Nadia Putri','Panitia','Foto 001'],['002','Rizky Ramadhan','Peserta','Foto 002'],['003','Dimas Pratama','Peserta','Foto 003'],['004','Alya Safitri','Peserta','Foto 004']];
export const ExcelWorkspace: React.FC = () => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const scale=spring({frame:f,fps,config:{damping:18,stiffness:80}});
 const selected=Math.min(3,Math.max(0,Math.floor(Math.max(0,f-110)/95)));
 const showFormula=f>360;
 return <div style={{width:'100%',height:'100%',background:'#f4f7f5',borderRadius:30,overflow:'hidden',fontFamily:'Arial',color:'#1a2821',boxShadow:'0 35px 100px #0006',transform:`scale(${.96+scale*.04})`}}>
  <div style={{height:78,background:'#176b45',color:'#fff',display:'flex',alignItems:'center',padding:'0 30px',fontSize:26,fontWeight:800}}>EXCEL <span style={{opacity:.7,fontWeight:400,marginLeft:14}}>· DATABASE PESERTA</span></div>
  <div style={{padding:26}}>
   <div style={{display:'grid',gridTemplateColumns:'90px 1fr 180px 170px',background:'#dcebe2',fontWeight:800,fontSize:20}}>{['ID','Nama','Kategori','Foto'].map(x=><div key={x} style={{padding:16}}>{x}</div>)}</div>
   {rows.map((r,i)=><div key={r[0]} style={{display:'grid',gridTemplateColumns:'90px 1fr 180px 170px',background:selected===i?'#fff4c7':i%2?'#fff':'#f7faf8',borderBottom:'1px solid #d9e1dc',fontSize:19,outline:selected===i?'3px solid #e9b72d':'none',position:'relative'}}>{r.map((v,j)=><div key={j} style={{padding:18}}>{v}</div>)}</div>)}
   <div style={{marginTop:28,background:'#fff',border:'2px solid #dce5df',borderRadius:18,padding:22}}>
    <div style={{fontSize:18,color:'#65736a',fontWeight:700}}>TEMPLATE KARTU PESERTA</div>
    <div style={{marginTop:16,background:'#176b45',color:'#fff',borderRadius:14,padding:24,minHeight:160}}>
     <div style={{fontSize:15,letterSpacing:3,color:'#d8f0e2'}}>IDENTITAS PESERTA</div>
     <div style={{fontSize:34,fontWeight:900,marginTop:18}}>{rows[selected][1].toUpperCase()}</div>
     <div style={{fontSize:20,marginTop:8}}>{rows[selected][2]} · ID {rows[selected][0]}</div>
    </div>
   </div>
   {showFormula&&<div style={{marginTop:22,padding:18,borderRadius:12,background:'#e8f0eb',fontSize:19}}><b>FORMULA DATA:</b> <span style={{color:'#176b45'}}> =XLOOKUP(A2;Database[ID];Database[Nama])</span></div>}
  </div>
 </div>;
};
