 function LowestNumber(numbers) {
    let min = numbers[0];
    for (let number of numbers){
        if (number < min) {
         min = number;
        }
    
    }
    return min;
 }

 const numbers = [22,33,44,55,7,88];
 const count = LowestNumber (numbers);
 console.log(count);