import React, { useState } from "react";

function Products(props) {

    let [products, setProducts] = useState({
            'iPhone 14':1000,
            'iPhone 15':1100,
            'Samsung S23 Ultra':1250,
        });

    /**
     * Lekcija 16: Planiranje i lekcija 17: State-ovi i izrada ove vezbe
     * 1. Input za unos imena proizvoda - newProductName, setProductNAme
     * 2. Input za unos cene - newProductPrice, setNewProductPrice
     * 3. Button za kreiranje proizvoda
     *                  -> onClick: addProducts
     *                  -> newProductName, newProductPrice
     *                  -> push products
     */

    let [newProductName, setNewProductName] = useState("");
    let [newProductPrice, setNewProductPrice] = useState("");

    function addProduct() {
        console.log(newProductName, newProductPrice);

        if (newProductName === "") {
            return;
        }

        if (newProductPrice === "") {
            return;
        }

        let newProduct = { [newProductName]: parseInt(newProductPrice)};

            setProducts(prev => ({
                ...prev,
                ...newProduct
            }));
    }

    return(
        <>
            <button onClick={ () => setProducts({}) }>Delete products</button>
            { Object.entries(products).map(([key, value]) => (
                <p>Name: {key}, Price: {value} with tax: ${ calculateTax(value, props.tax) }</p>
            )) }

            <div>
                <input onInput={ (e) => setNewProductName(e.target.value) } type="text" placeholder="Type product name"/>
                <input onInput={ (e) => setNewProductPrice(e.target.value) } type="number" min="0" placeholder="Type product price"/>
                <button onClick={ addProduct }>Add new product</button>
            </div>
        </>

    )
}

function calculateTax(price, tax) {
    return ((price*tax)/100)+price
}

export default Products;