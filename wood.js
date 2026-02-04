// 1. chair wood --> 3 cft 
// 2. tebel wood --> 5 cft
// 3. bed wood --> 50 cft

function woodQuantity(chairQuantity,tebelQuantity,bedQuantity) {
    const perChairWood = 3;
    const perTebelWood = 5;
    const perBedWood = 50;


    const chairTotalWood = chairQuantity * perChairWood;
    const tebelTotalWood = tebelQuantity * perTebelWood;
    const bedTotalWood = bedQuantity * perBedWood;

    const totalWood = chairTotalWood + tebelTotalWood + bedTotalWood;

    return totalWood;
    
}

const woodNumber = woodQuantity(0,0,2);
// console.log(woodNumber);

// 1.shart price = 500;
// 2. pant price =600;
// 3.shoe price = 900; 

function shoppingQuantity(shartQuantity,pantQuantity,shoeQuantity) {
    const perShartPrice = 500;
    const perpantPrice = 600;
    const pershoePrice = 900;


    const shartTotalPrice = shartQuantity * perShartPrice;
    const pantTotalPrice = pantQuantity * perpantPrice;
    const shoeTotalPrice = shoeQuantity * pershoePrice;

    const totalPrice = shartTotalPrice + pantTotalPrice + shoeTotalPrice;

    return totalPrice;
    
}

const shopingCost = shoppingQuantity(0,0,1)
console.log(shopingCost);

