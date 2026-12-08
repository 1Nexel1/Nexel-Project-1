
const counT = document.getElementById('countcart')
const page = document.body.dataset.page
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
		if (cartItems.some(i => i.id === items.id)) return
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

order.forEach(function (info) {
    info.addEventListener('click', () => {localStorage.setItem('selectedproduct', JSON.stringify(getProduct(info))
        )}
    )}
)


shopCart()

const reSet = document.getElementById('reset')

function reset() {
    localStorage.clear()
    location.reload()
}
if (reSet){
reSet.addEventListener('click', reset)
}