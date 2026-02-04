// Find the friend with the smallest name.
const names = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function lowestName (names) {
    let count =names[0];
    for (let name of names){
         
     if (name.length< count.length) {
        count = name;
        
     }
            
    }
    return count;
}
const countName = lowestName(names)
console.log(countName);


