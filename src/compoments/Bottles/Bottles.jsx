import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
import { getCartFromLocalStorage, getItemToCartLocalStorage, removeFromLocalStorage } from '../../utilities/localStorage';
import Cart from '../Cart/Cart';

const Bottles = ({ bottlePromise }) => {
    const [cart, setCart] = useState([]);
    const bottles = use(bottlePromise);
    //console.log(bottles)

    useEffect(()=>{
        const storedCart = getCartFromLocalStorage();
        //console.log(storedCart, bottles)
        const storeCart = [];
        for (const id of storedCart){
            const cartBottle = bottles.find(bottle => bottle.id === id)
            if(cartBottle){
                storeCart.push(cartBottle)
            }

        }
        setCart(storeCart)
    },[bottles])

    const handleAddToCart = (bottle) => {
        //console.log('clicked', bottle)
        const newCart = [...cart, bottle]
        setCart(newCart);
        getItemToCartLocalStorage(bottle.id)
    }

    const handleRemoveCart = (id) => {
        //console.log('removed', id)
        const newRemoveCart = cart.filter(bottle => bottle.id !== id)
        setCart(newRemoveCart)
        removeFromLocalStorage(id)

    }


    return (
        <div>
            <h3>Bottles : {bottles.length}</h3>
            <h5>Total Bottle: {cart.length}</h5>
            <Cart cart={cart} handleRemoveCart={handleRemoveCart}></Cart>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle key={bottle.id} bottle={bottle} handleAddToCart={handleAddToCart}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;