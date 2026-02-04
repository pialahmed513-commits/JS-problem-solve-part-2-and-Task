function minOfNumber(numbers) {
    let min = numbers[0];
    for( const number of numbers){
        if (number < min) {
            min = number;
            
        }

    }
return min;
    
}

const numbers = [22,33,44,55,66,90];
const lowest = minOfNumber(numbers);
console.log(lowest);
