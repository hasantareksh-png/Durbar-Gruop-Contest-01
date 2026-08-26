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