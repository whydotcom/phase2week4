import { useState } from "react";
import { Fragment } from 'react'

function ShoppingCart(props){
    return (
    <>
        <h1>Shopping Cart</h1>
        {props.cart.map(item => {
            return <Fragment key={item.id}>
            {<h2>{item.name}</h2>}
            {<p>{item.price}</p>}
            {<button onClick={() => {props.removing(item.id)}}>Remove From Cart</button>}
        </Fragment>

        })}
    </>
    )
}

export default ShoppingCart