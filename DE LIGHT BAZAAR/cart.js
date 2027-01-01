const cartList = document.getElementById('cartlist')
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || []

if (cartItems.length === 0){
  cartList.textContent = 'You Have No Item in Your Cart'
}

cartItems.forEach(function(item){
  const cart = `<div class='cartgrid'>
      <div class="prdcard">
      <div class="prdimg">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <p class="prdname">
        ${item.name}
      </p>
      <div class="order"> 
      <p>${item.price}</p>
      <p> In Stock </p>
			
      <a href="product.html"><button class="buy"> Order </button></a>
			<button class="remove">Remove Item</button>
      </div>
      <div class="line"></div>
    </div>
    </div>`

  cartList.insertAdjacentHTML('beforeend', cart)
	
  const cardBox = cartList.lastElementChild
  const orderbtn = cardBox.querySelector('.buy')
  const removebtn = cardBox.querySelector('.remove')

  orderbtn.addEventListener('click', () => {
    localStorage.setItem('selectedproduct', JSON.stringify(item))
  })

  removebtn.addEventListener('click', () => {
    cartItems = cartItems.filter(i => i.id !== item.id)
    localStorage.setItem('cartItems', JSON.stringify(cartItems))
    localStorage.setItem('bcart', cartItems.length)
    cardBox.remove()

    if (cartItems.length === 0) {
      cartList.textContent = 'You Have No Item in Your Cart'
    }
  })
})