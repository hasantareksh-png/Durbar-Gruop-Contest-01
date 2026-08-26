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


