const shelf = document.querySelector('.scroll')
const pageName = document.body.dataset.page
const filterButton = document.querySelectorAll('.category input')

const clickedFilter = document.querySelector('.category input:checked')

let activeFilter = clickedFilter ? clickedFilter.value : 'all'

let text = ''

const searchForm = document.getElementById('searchbar')
const inputText = document.getElementById('text')
const search = document.getElementById('search')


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
	
	const tagFilter = activeFilter === 'all'
	? mine : mine.filter(p => p.category.includes(activeFilter));

	const words = text.split(' ')

	const searchFilter = text === ''
	? tagFilter
	: tagFilter.filter(p => {
		const searchable = (p.name + ' ' + p.category.join(' ')).toLowerCase()
		return words.every(word => searchable.includes(word))
	})
	shelf.innerHTML = searchFilter.length ?
	searchFilter.map(productCard).join('') : '<p>No Products Here</p>'
		}

filterButton.forEach(radio => (
		
	radio.addEventListener('change',()=>{
		activeFilter = radio.value
		showProducts(product)
	})
))
function runSearch () {
	text = inputText.value.trim().toLowerCase()
	 showProducts(product)
}

if (search && inputText) {
	search.addEventListener('click', runSearch)
}

if (searchForm && inputText) {
	searchForm.addEventListener('submit', (e) => {
		e.preventDefault()
		runSearch()
	})
}

if (inputText) {
  inputText.addEventListener('input', runSearch)
}

showProducts(product)
