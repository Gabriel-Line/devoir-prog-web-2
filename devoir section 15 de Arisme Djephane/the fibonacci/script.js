
function fibonacciGenerator(n) {
    // Tableau qui va stocker la suite
    var output = [];
    
    // Si l'utilisateur demande 0 élément
    if (n === 1) {
        output = [0];
    } 
    else if (n >= 2) {
        // Les deux premiers nombres obligatoires de Fibonacci
        output = [0, 1];
        
        // Boucle pour calculer les nombres suivants jusqu'à atteindre 'n' éléments
        for (var i = 2; i < n; i++) {
            // On ajoute la somme des deux derniers nombres du tableau
            output.push(output[output.length - 2] + output[output.length - 1]);
        }
    }
    
    // Retour du tableau final
    return output;
}

