// Photo lighting is intentionally isolated from the heavier space-scene runtime.
// Pointer movement reveals a circular patch of the untouched image; tap remains
// an accessible full-image alternative for touch and keyboard users.
document.querySelectorAll('.about-photo').forEach(photo=>{
  const original=photo.querySelector('img');
  if(!original||photo.querySelector('.photo-lit-copy'))return;
  const litCopy=original.cloneNode(false);
  litCopy.className='photo-lit-copy';
  litCopy.setAttribute('aria-hidden','true');
  litCopy.removeAttribute('loading');
  photo.append(litCopy);
  const moveSpotlight=event=>{
    const rect=photo.getBoundingClientRect();
    const x=Math.max(0,Math.min(100,(event.clientX-rect.left)/rect.width*100));
    const y=Math.max(0,Math.min(100,(event.clientY-rect.top)/rect.height*100));
    photo.style.setProperty('--spot-x',`${x.toFixed(2)}%`);
    photo.style.setProperty('--spot-y',`${y.toFixed(2)}%`);
  };
  photo.addEventListener('pointerenter',event=>{moveSpotlight(event);photo.classList.add('is-spotlit');});
  photo.addEventListener('pointermove',moveSpotlight);
  photo.addEventListener('pointerleave',()=>photo.classList.remove('is-spotlit'));
});

document.addEventListener('click',event=>{
  const target=event.target;
  const photo=target instanceof Element?target.closest('.about-photo'):null;
  if(!photo)return;
  const photos=[...document.querySelectorAll('.about-photo')];
  const shouldLight=!photo.classList.contains('is-lit');
  photos.forEach(item=>item.classList.remove('is-lit'));
  if(shouldLight)photo.classList.add('is-lit');
});
