function keepSection(){
 document.querySelectorAll('.languages a').forEach(a=>a.hash=location.hash);
}
keepSection();
window.addEventListener('hashchange',keepSection);
