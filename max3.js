const jim = 88;
const tim = 185;
const kim = 99;

if (jim > tim && jim > kim ) {
    console.log('jim is ultimate boss');
    
}
else if (tim > jim && tim > kim) {
    console.log('tim is ultimate boss');
    
}

else{
    console.log('kim is the kardashian');
}

// function use kore

function maxOfThree(num1,num2,num3) {
        if (num1 > num2,num1>num3) {
            return num1;
            
        }
        else if (num2>num1, num2>num3) {
            return num2;
            
        }

        else{
            return num3;
        }
}

const maxNumber =maxOfThree (44,166,99);
console.log(maxNumber);

// math () use kore

const max = Math.max(11,23,44,55,66,77,999);
console.log('max number is : ',max);