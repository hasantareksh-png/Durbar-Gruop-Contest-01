// problem-2


type NumberProperties = {
    even: number;
    odd: number;
    positive: number;
    negative: number;
}; 

function countNumberProperties(numbers: number[]):NumberProperties {
    
    let even = 0; 
    let odd = 0; 
    let positive = 0; 
    let negative = 0; 

    for (const number of numbers) {
        
        if (number % 2 === 0){
            even++;
        }
        
        else { odd++; }

        if (number > 0) {
            positive++; 
        }
        if (number < 0) {
            negative++; 

        }
    }

    return { even, odd, positive,negative }; 
}
