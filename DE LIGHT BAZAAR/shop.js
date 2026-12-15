const shelf = document.querySelector('.scroll')
const pageName = document.body.dataset.page
const filterButton = document.querySelectorAll('.category input')

const clickedFilter = document.querySelector('.category input:checked')

let activeFilter = clickedFilter ? clickedFilter.value : 'all'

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
	const inCart = cartItems.some(item => item.id === String(p.id))
	return `<div class="prdcard" data-id="${p.id}">
      <div class="prdimg">
        <img src="${esc(p.image)}" alt="${esc(p.name)}">
      </div>
      <p class="prdname">${esc(p.name)}</p>
      <div class="order">
        <p>Price: N${esc(p.price)}</p>
        <p>${p.in_stock ? 'In Stock' : 'Out of Stock'}</p>
				
        <a href="product.html"><button class="buy">Order</button></a>
				
        <button class="add">${inCart ? 'Added' : 'Add to cart'}</button>
      </div>
      <div class="line"></div>
    </div>`
}
function showProducts(list) {
	const mine = pageName === 'index'
 ? list : list.filter(p => p.category.includes(pageName))
	const shown = activeFilter === 'all'
	? mine : mine.filter(p => p.category.includes(activeFilter))
	shelf.innerHTML = shown.length ?
	shown.map(productCard).join('') : '<p>No Products Here</p>'
		}

filterButton.forEach(radio => (
		
	radio.addEventListener('change',()=>{
		activeFilter = radio.value
		showProducts(product)
	})
))

showProducts(product)
