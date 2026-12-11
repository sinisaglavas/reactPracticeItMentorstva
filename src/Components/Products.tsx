import React from "react";

const products = [
    'iPhone 14', 'iPhone 15', 'Samsung S23 Ultra'
];

interface ProductInterface {
    [key: string]: number
}

interface ProductProps {
    tax: number;
}

const items: ProductInterface = {
    'iPhone 14':1000,
    'iPhone 15':1100,
    'Samsung S23 Ultra':1250,
};


function Products(props: ProductProps) {
    console.log(props.tax);
    return(
        <>
            <p>Hello World!</p>

            { products.map(phone => (
                 <p key={phone}>{phone}, tax: {props.tax}</p>
            ))}

            { Object.entries(items).map(([key, value]) => (
                <div className="m-2" key={key}>
                    <h5>Name: {key}, Price: {value}</h5>
                    <p>with tax: ${ calculateTax(value, props.tax) }</p>
                </div>

            )) }
        </>

    )
}

function calculateTax(price:number, tax:number):number {
    return ((price*tax)/100)+price
}

export default Products;