import { useState } from 'react'
import { Fragment } from 'react'

function ProductList(props){
    return (
        <>
            <h1>Catalogue</h1>
            {props.products.map(item => {
                return <Fragment key={item.id}>
                    {<h2>{item.name}</h2>}
                    {<p>{item.price}</p>}
                    {<button onClick={() => {props.adding(item.id)}}>Add To Cart</button>}
                </Fragment>
                
            })}
        </>
    )
}


export default ProductList