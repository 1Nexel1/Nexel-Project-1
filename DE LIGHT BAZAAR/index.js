
const counT = document.getElementById('countcart')
let bcart = Number(localStorage.getItem('bcart')) || 0
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || []

function shopCart() {
if (counT) {
    counT.textContent = bcart
    }
}

const order = document.querySelectorAll('.order .buy')

function getProduct(card){
    return {
		id: card.dataset.id,
        name: card.querySelector('.prdname').textContent.trim(),
        image: card.querySelector('img').getAttribute('src'),
        price: card.querySelector('.order p').textContent.trim()
    }
}

document.addEventListener('click', (e) => {
	const card = e.target.closest('.prdcard')
	if (!card) return

	if (e.target.closest('.buy')) {
		localStorage.setItem('selectedproduct', JSON.stringify(getProduct(card)))
	}

	const addButton = e.target.closest('.add')
	if (addButton) {
		const item = getProduct(card)
		if (cartItems.some(i => i.id === item.id)) {addButton.textContent = 'Added'
		return} 
		cartItems.push(item)
		localStorage.setItem('cartItems', JSON.stringify(cartItems))
		bcart++
		localStorage.setItem('bcart', bcart)
		addButton.textContent = 'Added'
		shopCart()
	}
})

function addCart(){
    bcart++
    localStorage.setItem('bcart', bcart)
		
    shopCart()
}


shopCart()

const reSet = document.getElementById('reset')

function reset() {
    localStorage.clear()
    location.reload()
}
if (reSet){
reSet.addEventListener('click', reset)
}

window.addEventListener('pageshow', () => {
	bcart = Number(localStorage.getItem('bcart')) || 0
	cartItems = JSON.parse(localStorage.getItem('cartItems')) || []
	shopCart()
})

window.addEventListener('pageshow', (e) => {
	if (e.persisted) showProducts(allProducts)
})
