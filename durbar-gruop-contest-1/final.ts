// promblem-1


function getMonthName(monthNumber: number): string {
    
    const month: string[] = [

    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July", 
    "August", 
    "September", 
    "October",
    "November",
    "December"
    
    ]; 

    const index: number = monthNumber - 1; 
    return month[index]; 
}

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


// problem-3

function checkMathOperationsForNine(a: number, b: number): string {
    
    const sum: number = a + b;
    const difference: number = a - b;
    const product: number = a * b;
    const quotient: number = a / b;

    if (sum === 9 || difference === 9 || product === 9 || quotient === 9) {
        return "Nine";
    }

    else {
        return "Nein"; 
    }
}


problem -4

function extractBodyContent(htmlString: string): string {
    
    const bodyPart = htmlString.split("<body>")[1]; 
    const bodyContent = bodyPart.split("</body>")[0];
    return bodyContent; 

}


// problem-5

function calculateRemainingMoney(
    totalMoney: number,
    cakeCost: number,
    donutCost: number
): number {
    let remainingMoney = totalMoney - cakeCost;

    if (remainingMoney < 0) {
        return remainingMoney;
    }

    const donuts = Math.floor(remainingMoney / donutCost);

    return remainingMoney - (donuts * donutCost);
}

