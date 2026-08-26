problem -4

function extractBodyContent(htmlString: string): string {
    
    const bodyPart = htmlString.split("<body>")[1]; 
    const bodyContent = bodyPart.split("</body>")[0];
    return bodyContent; 

}