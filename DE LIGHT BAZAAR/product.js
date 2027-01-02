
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




const sizeSection = document.getElementById('sizesection')
const sizeText = document.getElementById('sizetext')
const sizeValues = document.getElementById('sizevalues')
const sizeMessage = document.getElementById('sizemessage')

async function loadSizes() {
	sizeSection.hidden = true
	
	if (!productSelected) return

	const { data, error } = await db.from('products')
		.select('sizetext, sizevalue')
		.eq('id', productSelected.id)
		.single()

	
	/*if (error) {
		alert('Could not load sizes: ' + error.message)
		return
	}
	alert('sizetext: ' + data.sizetext + ' | sizevalue: ' + data.sizevalue)

	if (!data || !data.sizevalue) return*/


	
	if (error) {
		console.log('Could not load products', error.message)
	}
	if (error || !data || !data.sizevalue) return
	
	sizeText.textContent = data.sizetext || 'Size'

	data.sizevalue.split(',').forEach((value, index) => {
		const size = value.trim()
		if (size === '') return

		const input = document.createElement('input')
		input.type = 'radio'
		input.name = 'sizeB'
		input.id = 'size' + index
		input.value = size
		
		const label = document.createElement('label')
		label.htmlFor = 'size' + index
		label.textContent = size
		

		sizeValues.append(input, label)
	})

	sizeSection.hidden = false
}

loadSizes()




const whatsappNumber = '+234 916 073 7310'
const buyOne = document.getElementById('buyone')

sizeMessage.addEventListener('change', () => sizeMessage.hidden = true)


buyOne.addEventListener('click', () => {
	if (!productSelected) return

	const chosenSize = document.querySelector('input[name="sizeB"]:checked')
		
	if (!sizeSection.hidden && !chosenSize) {
		
		sizeMessage.hidden = false
		
		sizeSection.scrollIntoView({ behavior: 'smooth', block:'center' })
	}
	sizeMessage.hidden = true

	if (!cartItems.some(i => i.id === productSelected.id)) {
		addCart()
		cartItems.push(productSelected)
		localStorage.setItem('cartItems', JSON.stringify(cartItems))
		addtoCart.textContent = 'Added'
	}

	const units = setUnit > 0 ? setUnit : 1
	const price = Number(productSelected.price.replace(/[^0-9.]/g, ''))
	const total = price * units
	const imageUrl = new URL(productSelected.image, window.location.href).href

	const message = 'Hello De Light Bazaar, I want to buy:\n\n'
		+ productSelected.name + '\n'
		+ (chosenSize ? sizeText.textContent + ': ' + chosenSize.value + '\n' : '')
		+ 'Units: ' + units + '\n'
		+ 'Price: N' + price + ' each\n'
		+ 'Total: N' + total + '\n\n'
		+ imageUrl

	window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message), '_blank')
})