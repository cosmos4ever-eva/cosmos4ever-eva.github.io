// Photo lighting is intentionally isolated from the heavier space-scene runtime.
// A tap lights one portrait; tapping it again returns the collage to its idle glow.
document.addEventListener('click',event=>{
  const target=event.target;
  const photo=target instanceof Element?target.closest('.about-photo'):null;
  if(!photo)return;
  const photos=[...document.querySelectorAll('.about-photo')];
  const shouldLight=!photo.classList.contains('is-lit');
  photos.forEach(item=>item.classList.remove('is-lit'));
  if(shouldLight)photo.classList.add('is-lit');
});
