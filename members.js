function alignMembers(){
 const grid=document.querySelector('.roster');
 if(!grid)return;
 const cards=[...grid.querySelectorAll('.member .bio')];
 grid.style.removeProperty('--bio-height');
 if(matchMedia('(max-width:600px)').matches)return;
 const largest=Math.max(...cards.map(card=>card.getBoundingClientRect().height));
 grid.style.setProperty('--bio-height',Math.ceil(largest)+'px');
}
window.addEventListener('resize',alignMembers);
window.addEventListener('load',alignMembers);
window.addEventListener('hashchange',alignMembers);
alignMembers();
