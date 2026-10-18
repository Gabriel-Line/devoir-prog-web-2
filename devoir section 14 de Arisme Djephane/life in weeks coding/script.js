
function lifeInWeeks(age) {
    
    // Calcul du nombre d'années qu'il reste jusqu'à 90 ans
    var yearsRemaining = 90 - age;
    
    // Conversion de ces années en jours, semaines et mois
    var days = yearsRemaining * 365;
    var weeks = yearsRemaining * 52;
    var months = yearsRemaining * 12;
    
    // Affichage du résultat 
    console.log("You have " + days + " days, " + weeks + " weeks, and " + months + " months left.");

}

// Appel de la fonction avec 28 ans
lifeInWeeks(28);