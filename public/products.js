document.addEventListener('DOMContentLoaded', () => {
  const catalog = document.getElementById('catalog');
  if (!catalog) {
    console.error('❌ catalog не найден');
    return;
  }

  const raw = localStorage.getItem('medica-products');
  console.log('RAW localStorage:', raw);

  if (!raw) {
    console.warn('⚠️ В localStorage нет товаров');
    return;
  }

  const products = JSON.parse(raw);
  console.log('PARSED products:', products);
  console.log('ARRAY?', Array.isArray(products), 'LENGTH:', products.length);

  catalog.innerHTML = ''; 

  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';

    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">${p.price} тг</div>
      <button onclick="addToCart('${p.name}', ${p.price})">
        В корзину
      </button>
    `;

    catalog.appendChild(div);
  });
});

