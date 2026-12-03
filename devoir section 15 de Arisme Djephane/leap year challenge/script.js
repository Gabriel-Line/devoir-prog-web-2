
function isLeap(year) {
    // 1 : Vérification si l'année est divisible par 4
    if (year % 4 === 0) {
        
        // 2 : Vérification si elle est aussi divisible par 100
        if (year % 100 === 0) {
            
            // 3 : Vérification si elle est aussi divisible par 400
            if (year % 400 === 0) {
                return "Leap year.";
            } else {
                return "Not leap year.";
            }
            
        } else {
            return "Leap year.";
        }
        
    } else {
        return "Not leap year.";
    }
}

