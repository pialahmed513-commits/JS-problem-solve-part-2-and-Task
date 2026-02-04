// total price ber kora:

const product = [
    {name: 'shampo',price: 1200},
    {name: 'saban',price: 100},
    {name: 'losun',price: 500},
    {name: 'sonno',price: 400}
]

function totalPrice(products) {
   let taka = 0;
   for ( const item of products){
          taka = taka + item.price;
        
   }
    return taka;
}

const total = totalPrice(product);
console.log(total);