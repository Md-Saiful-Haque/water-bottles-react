const getCartFromLocalStorage = () => {
    const storedCartString = localStorage.getItem('cart')

    if(storedCartString){
        const storeCart = JSON.parse(storedCartString)
        return storeCart
    }
    return [];
}

const saveCartToLocalStorage = (cart) => {
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified)
}

const getItemToCartLocalStorage = (id) => {
    const cart = getCartFromLocalStorage()
    cart.push(id)
    saveCartToLocalStorage(cart)
}

const removeFromLocalStorage = (id) => {
    const storedCart = getCartFromLocalStorage();
    const remainingCart = storedCart.filter(storedId => storedId !== id);
    saveCartToLocalStorage(remainingCart);
}

export { getCartFromLocalStorage , getItemToCartLocalStorage , removeFromLocalStorage }