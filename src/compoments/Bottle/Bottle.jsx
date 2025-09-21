import React from 'react';
import './Bottle.css'

const Bottle = ({bottle, handleAddToCart}) => {
    
    const {img, name, price} = bottle;

    //console.log(bottle)
    return (
        <div className='card'>
            <img src={img} alt="" />
            <h4>{name}</h4>
            <h5>${price}</h5>
            <button onClick={() => handleAddToCart(bottle)}>Add to Cart</button>
        </div>
    );
};

export default Bottle;