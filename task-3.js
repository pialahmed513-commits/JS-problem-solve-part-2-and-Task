// Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets, and mobile and returns the total money required.

function calculateElectronicsBudget( numLaptop,numTablet,numMobile) {
    const laptop = 35000 ;
    const tablet = 15000 ;
    const mobile = 20000 ;



const totalLaptopPrice = numLaptop * laptop;
const totalTabletPrice = numTablet * tablet;
const totalMobilePrice = numMobile * mobile ; 


const totalPrice = totalLaptopPrice + totalMobilePrice +totalTabletPrice;
return totalPrice;


}
const device = calculateElectronicsBudget (1,1,1);
console.log(device);
