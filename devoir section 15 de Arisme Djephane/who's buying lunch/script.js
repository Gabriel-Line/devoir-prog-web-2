
function whosPaying(names) {
    // 1. Calcul de la quantite totale de personnes dans la liste
    var numberOfPeople = names.length;
    
    // 2. Generation de la position aléatoire de l'index 
    var randomPersonPosition = Math.floor(Math.random() * numberOfPeople);
    
    // 3. Sélection du nom correspondant à cette position aléatoire
    var randomPerson = names[randomPersonPosition];
    
    // 4. Retour de la phrase avec le nom choisi
    return randomPerson + " is going to buy lunch today!";
}

