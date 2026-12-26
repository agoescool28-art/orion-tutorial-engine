import React from 'react';
export const ScreenMockup: React.FC = () => <div style={{width:'100%',height:'100%',background:'#f4f6f8',borderRadius:28,overflow:'hidden',color:'#17202a',fontFamily:'Arial',boxShadow:'0 30px 90px rgba(0,0,0,.28)'}}>
  <div style={{height:74,background:'#176b45',color:'white',display:'flex',alignItems:'center',padding:'0 30px',fontSize:27,fontWeight:700}}>Microsoft Excel · Database Peserta</div>
  <div style={{padding:28}}>
    <div style={{display:'grid',gridTemplateColumns:'90px 1fr 180px 160px',background:'#dcebe2',fontWeight:700,fontSize:22}}>{['ID','Nama','Kategori','Foto'].map(x=><div key={x} style={{padding:18}}>{x}</div>)}</div>
    { [['001','Nadia Putri','Panitia','Foto 001'],['002','Rizky Ramadhan','Peserta','Foto 002'],['003','Dimas Pratama','Peserta','Foto 003']].map((r,i)=><div key={r[0]} style={{display:'grid',gridTemplateColumns:'90px 1fr 180px 160px',background:i%2?'white':'#f8fbf9',borderBottom:'1px solid #d8dfda',fontSize:21}}>{r.map((v,j)=><div key={j} style={{padding:18}}>{v}</div>)}</div>)}
    <div style={{marginTop:38,background:'white',border:'2px solid #d9e2dc',borderRadius:18,padding:24}}><div style={{fontSize:19,color:'#647067'}}>TEMPLATE KARTU PESERTA</div><div style={{marginTop:18,background:'#176b45',color:'white',borderRadius:12,padding:24}}><div style={{fontSize:17,letterSpacing:3}}>IDENTITAS PESERTA</div><div style={{fontSize:34,fontWeight:800,marginTop:20}}>NADIA PUTRI</div><div style={{fontSize:21,marginTop:8}}>PANITIA · ID 001</div></div></div>
  </div>
</div>;
