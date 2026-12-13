const unitPlus = document.getElementById('plus')
const count = document.getElementById('count')
const unitMinus = document.getElementById('minus')
const addtoCart = document.getElementById('add')



let unit = 0

function addOne() {
    
    unit++
    count.textContent = unit
    
}

function minusOne() {
    if(unit>0){
        unit--
        count.textContent = unit
    }
}

unitPlus.addEventListener('click', addOne )
unitMinus.addEventListener('click', minusOne )









const pName = document.getElementById('pname')
const pImg = document.getElementById('pimg')
const pPrice = document.getElementById('pprice')
const pAdd = document.getElementById('add')
const productSelected = JSON.parse(localStorage.getItem('selectedproduct'))

if (productSelected) {
    pImg.alt = productSelected.name,
			
    pImg.src = productSelected.image,
			
    pName.textContent = productSelected.name,
			
    pPrice.textContent = productSelected.price

		if (cartItems.some(i => i.id === productSelected.id))
	{	addtoCart.textContent = "Added"
			}
		
} else {
    pName.textContent = "No products selected "
}

addtoCart.addEventListener('click', () => {

	/*if (addtoCart.textContent === "Added") return*/

	if (cartItems.some(i => i.id === productSelected.id))
	{	addtoCart.textContent = "Added"
		return	}

	addtoCart.textContent = "Added"
		addCart()
	
	cartItems.push(productSelected)
	
	localStorage.setItem('cartItems', JSON.stringify(cartItems))
})






