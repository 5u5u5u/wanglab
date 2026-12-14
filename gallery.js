// 每项填写 {category:"科研日常", src:"images/文件名.jpg", title:"照片说明", date:"年-月"}
const photos = [];
const filters = document.querySelector('#filters');
const gallery = document.querySelector('#gallery');
const modal = document.querySelector('dialog');
const categories = ['科研日常','野外考察','学术交流','团队活动'];
function show(category) {
  gallery.replaceChildren();
  for (const button of filters.children) {
    const active = button.textContent === category;
    button.setAttribute('aria-pressed',String(active));
    button.className = active ? 'btn btn-success' : 'btn btn-outline-success';
  }
  for (const photo of photos) {
    if (category !== '全部' && category !== photo.category) continue;
    const button = document.createElement('button');
    button.className = 'col-md-4 border-0 bg-transparent text-start';
    const image = document.createElement('img');
    image.className = 'w-100 mb-2';
    image.style.cssText = 'aspect-ratio: 3/2; object-fit: cover';
    image.loading = 'lazy';
    image.src = photo.src;
    image.alt = photo.title;
    const caption = [photo.date, photo.title].filter(Boolean).join(' · ');
    button.append(image,caption);
    button.onclick = () => {
      modal.querySelector('img').src = photo.src;
      modal.querySelector('img').alt = photo.title;
      modal.querySelector('#caption').textContent = caption;
      modal.showModal();
    };
    gallery.append(button);
  }
}
if (photos.length) {
  for (const name of ['全部', ...categories.filter(c => photos.some(p => p.category === c))]) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => show(name);
    filters.append(button);
  }
  show('全部');
}

