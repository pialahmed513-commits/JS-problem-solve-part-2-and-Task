 function checkVowels(numbers) {
    const vowels = ['a','e','i','o','u'];
        let count = 0;

        numbers = numbers.toLowerCase()
    

    for (const number of numbers){
        if (vowels.includes(number)) {
            count = count + 1;
            
        }

    }
    return count;
 }

 const word = 'piaal';
 const vowel = checkVowels(word);
 console.log(vowel);