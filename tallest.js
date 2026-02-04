// tallest number count:

function tallestNum(number) {
    let max = number[0];
    for(const num of number){
         if (num > max) {  
         max = num;

         }
    }
    return max;
}

const height =[22,44,66,277,88,99,];
const max = tallestNum(height);
console.log('max number is :',max);