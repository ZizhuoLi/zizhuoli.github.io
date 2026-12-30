const viewer=document.getElementById('viewer');
const viewerPicture=viewer.querySelector('img');
const figureTitle=viewer.querySelector('h3');
const caption=viewer.querySelector('#caption');
for(const b of document.querySelectorAll('.figure')){
  b.addEventListener('click',()=>{
    const source=b.querySelector('img');
    viewerPicture.src=source.src;
    viewerPicture.alt=source.alt;
    viewer.querySelector('#full-figure').href=source.src;
    figureTitle.textContent=b.closest('article').querySelector('h3').textContent;
    caption.textContent=source.alt;
    viewer.showModal();
  });
}
viewer.querySelector('button').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{
  if(e.target===viewer) {
    const r=viewer.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();
  }
});
