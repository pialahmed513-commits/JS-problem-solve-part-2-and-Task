function discountPrice(Quantity) {
   if (Quantity <= 100) {
      const total = Quantity * 100;
      return total;
    
   }
   else if (Quantity <= 200) {
    const total = Quantity * 90;
    return total;
    
   }
   else{
    const total = Quantity * 70;
    return total;
   }
    
}

const total = discountPrice(300);
console.log(total);