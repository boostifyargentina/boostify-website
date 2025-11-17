async function load(){
  const data = await fetch("data/products.json").then(r=>r.json());
  const cont = document.getElementById("products");
  data.products.forEach(p=>{
    const div = document.createElement("div");
    div.className="card";
    div.innerHTML = `
      <img src="${p.image}">
      <h3>${p.title}</h3>
      <p>$ ${p.price}</p>
      <a href="producto.html?slug=${p.slug}">Ver producto</a>
    `;
    cont.appendChild(div);
  });
}
load();
