const unitPlus = document.getElementById('plus')
const count = document.getElementById('count')
const unitMinus = document.getElementById('minus')
const addtoCart = document.getElementById('add')



let setUnit = 0

function addOne() {
    
    setUnit++
    count.textContent = setUnit
    
}

function minusOne() {
    if(setUnit > 0){
        setUnit--
        count.textContent = setUnit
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






