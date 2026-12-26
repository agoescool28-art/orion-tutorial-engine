export const tutorialConfig = {
  title: 'Membuat Kartu Peserta Otomatis',
  width: 1080, height: 1920, fps: 30, durationInFrames: 720,
  scenes: [
    {id:'intro', startFrame:0, endFrame:90, title:'ORION TUTORIAL', instruction:'Dari proses manual menjadi otomatis.'},
    {id:'database', startFrame:90, endFrame:240, title:'LANGKAH 01 · DATABASE', instruction:'Susun data peserta dalam tabel yang rapi.'},
    {id:'formula', startFrame:240, endFrame:480, title:'LANGKAH 02 · FORMULA', instruction:'Hubungkan data agar kartu berubah otomatis.'},
    {id:'result', startFrame:480, endFrame:720, title:'HASIL AKHIR', instruction:'Satu template. Banyak kartu peserta.'}
  ]
};
