
const product = [
    {name: 'shampo',price: 1200,Quantity: 2},
    {name: 'saban',price: 100,Quantity: 3},
    {name: 'losun',price: 500,Quantity: 1},
    {name: 'sonno',price: 400,Quantity: 5}
]

function shoppingCost(products) {
    let total = 0;
    for( const item of products){
        const totalPrice = item.price * item.Quantity;
        total = total + totalPrice;
        

    }
    // const avg = total/products.length;  avg br korar
    // return avg;
    return total;
}

const cost = shoppingCost(product);
console.log(cost);