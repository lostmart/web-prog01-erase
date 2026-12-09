const images = [
  {
    src: "https://images.pexels.com/photos/40708208/pexels-photo-40708208.jpeg",
    title: "Nature is alive !",
    tag: "nature",
  },
  {
    src: "https://images.pexels.com/photos/40600551/pexels-photo-40600551.jpeg",
    title: "Trees in autumn",
    tag: "nature",
  },
  {
    src: "https://images.pexels.com/photos/26347137/pexels-photo-26347137.jpeg",
    title: "Boats and stuff",
    tag: "travel",
  },
];

document.querySelector(".filter-container").innerHTML = `
   <article class="card">
   <img
              src="${images[1].src}"
              alt="some flowers in the garden"
            />
        <h3 class="card-title">${images[1].title}</h3>
        <span class="card-tag">nature</span>
   </article>


`;
