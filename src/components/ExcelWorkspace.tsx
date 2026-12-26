import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const data = [
  ['E001','Nadia Putri','Produksi','Rp5.200.000'],
  ['E002','Rizky Ramadhan','Quality','Rp5.600.000'],
  ['E003','Dimas Pratama','Engineering','Rp6.100.000'],
  ['E004','Alya Safitri','Warehouse','Rp5.000.000'],
  ['E005','Bima Saputra','Produksi','Rp5.350.000'],
];
const headers=['ID','NAMA','DEPARTEMEN','GAJI'];
const cell=(active=false):React.CSSProperties=>({padding:'15px 12px',borderRight:'1px solid #dce4df',borderBottom:'1px solid #dce4df',background:active?'#fff1b8':'#fff',fontSize:17,fontWeight:active?800:500});
export const ExcelWorkspace: React.FC = () => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const enter=spring({frame:f,fps,config:{damping:18,stiffness:85}});
 const stage=f<360?0:f<720?1:f<1080?2:f<1440?3:4;
 const selected=Math.min(4,Math.max(0,Math.floor(Math.max(0,f-240)/240)));
 const row=data[selected];
 const formula=stage<=1?'=VLOOKUP(G2,A2:D6,2,FALSE)': '=XLOOKUP(G2,A2:A6,B2:B6,"Tidak ditemukan")';
 const activeFormula=stage===2?'=VLOOKUP(G2,A2:D6,2,FALSE)': '=XLOOKUP(G2,A2:A6,B2:B6,"Tidak ditemukan")';
 const result=stage<3?row[1]:row[1];
 const highlight=stage===1||stage===2||stage===3;
 return <div style={{width:'100%',height:'100%',background:'#f5f7f6',borderRadius:28,overflow:'hidden',fontFamily:'Arial',color:'#17251e',boxShadow:'0 30px 90px #0007',transform:`scale(${.94+enter*.06})`}}>
  <div style={{height:64,background:'#176b45',color:'#fff',display:'flex',alignItems:'center',padding:'0 25px',gap:18}}>
   <div style={{fontSize:22,fontWeight:900}}>X</div><div style={{fontSize:19,fontWeight:800}}>Excel · Lookup Lab</div><div style={{marginLeft:'auto',fontSize:13,opacity:.8}}>ORION TUTORIAL</div>
  </div>
  <div style={{padding:22}}>
   <div style={{fontSize:13,color:'#627168',fontWeight:800,letterSpacing:2,marginBottom:10}}>DATABASE KARYAWAN · A1:D6</div>
   <div style={{display:'grid',gridTemplateColumns:'90px 1.35fr 1.2fr 1fr',background:'#e4eee8'}}>
    {headers.map(h=><div key={h} style={{...cell(),background:'#dce9e1',fontSize:13,fontWeight:900}}>{h}</div>)}
   </div>
   {data.map((r,i)=><div key={r[0]} style={{display:'grid',gridTemplateColumns:'90px 1.35fr 1.2fr 1fr',outline:highlight&&selected===i?'3px solid #e8b72e':'none',position:'relative'}}>
    {r.map((v,j)=><div key={j} style={cell(highlight&&selected===i)}>{v}</div>)}
   </div>)}
   <div style={{marginTop:22,border:'1px solid #d4dfd8',borderRadius:14,overflow:'hidden',background:'#fff'}}>
    <div style={{padding:'12px 16px',background:'#eaf1ed',fontSize:13,fontWeight:900,letterSpacing:1}}>LEMBAR PENCARIAN · G2 = {row[0]}</div>
    <div style={{padding:16}}>
     <div style={{fontSize:12,color:'#718078',fontWeight:800}}>FORMULA BAR</div>
     <div style={{marginTop:8,padding:13,background:'#f6f8f7',border:'1px solid #d7e1db',borderRadius:8,fontSize:stage>=2?15:16,fontWeight:700,color:'#176b45',overflowWrap:'anywhere'}}>{activeFormula}</div>
     <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginTop:14}}>
      <div style={{background:'#f1f5f2',padding:12,borderRadius:9}}>
       <div style={{fontSize:11,color:'#718078',fontWeight:900}}>ID YANG DICARI</div><div style={{fontSize:23,fontWeight:900,marginTop:5}}>{row[0]}</div>
      </div>
      <div style={{background:'#e2f2e8',padding:12,borderRadius:9,border:stage>=2?'2px solid #1d9b59':'1px solid #cfe3d6'}}>
       <div style={{fontSize:11,color:'#397653',fontWeight:900}}>HASIL PENCARIAN</div><div style={{fontSize:20,fontWeight:900,marginTop:5}}>{stage>=2?result:'—'}</div>
      </div>
     </div>
    </div>
   </div>
   <div style={{marginTop:18,padding:15,borderRadius:12,background:stage===4?'#fff1ce':'#edf2ef',borderLeft:'5px solid #e7b52f'}}>
    <div style={{fontSize:12,fontWeight:900,letterSpacing:1,color:'#64736a'}}>CATATAN PRAKTIK</div>
    <div style={{fontSize:15,lineHeight:1.4,marginTop:6}}>{stage===0?'Tabel sumber: kolom ID menjadi kunci pencarian.':stage===1?'VLOOKUP mencari di kolom paling kiri, lalu mengambil hasil berdasarkan nomor kolom.':stage===2?'Argumen 2 berarti kolom Nama; FALSE meminta kecocokan tepat.':stage===3?'XLOOKUP memisahkan rentang pencarian dan rentang hasil.': 'XLOOKUP lebih fleksibel: bisa mencari ke kiri/kanan dan punya nilai jika tidak ditemukan.'}</div>
   </div>
  </div>
 </div>;
};
