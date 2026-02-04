
const mobiles = [ 
  {name : 'samsung', price : 30000, camera : '20mp', color :' black'},
  {name : 'xomie', price : 20000, camera : '20mp', color :' black'},
  {name : 'Iphone', price : 100000, camera : '70mp', color : 'black'},
  {name : 'walton', price : 10000, camera : '20mp', color : 'black'},
  {name : 'tecno', price : 15000, camera : '20mp', color : 'black'}

]

function cheapMobile(phones) {
    let min = phones[0];
    for(const phone of phones){
        if (phone.price < min.price) {
            min = phone;
            
            
        }

    }
    return min;
}


const cheapPrice = cheapMobile(mobiles);
console.log(cheapPrice);