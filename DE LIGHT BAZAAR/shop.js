const shelf = document.querySelector('.scroll')
const pageName = document.body.dataset.page

function esc(text) {
	return String(
		text
	)
	.replace(/&/g, '&amp;')
	.replace(/</g, '&lt;')
	.replace(/>/g, '&gt;')
	.replace(/"/g, '&quot;')
}

function productCard(p) {
	const inCart = cartItems.some(item => item.id === string(p.id))
	return `<div class="prdcard" data-id="${p.id}">
      <div class="prdimg">
        <img src="${esc(p.image)}" alt="${esc(p.name)}">
      </div>
      <p class="prdname">${esc(p.name)}</p>
      <div class="order">
        <p>Price: N${esc(p.price)}</p>
        <p>${p.in_stock ? 'In Stock' : 'Out of Stock'}</p>
        <a href="product.html"><button class="buy">Order</button></a>
        <button class="add" ${p.in_stock ? '' : 'disabled'}>${inCart ? 'Added' : 'Add to cart'}</button>
      </div>
      <div class="line"></div>
    </div>`
}

function showProducts(list) {
	const mine = pageName === 'index'
 ? list : list.filter(p => p.category === pageName)
	shelf.innerHTML = mine.length ?
	mine.map(productCard).join('') : '<p>No Products Here</p>'
		}
showProducts(product)