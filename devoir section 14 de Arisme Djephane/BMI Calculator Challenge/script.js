
// Définition de la fonction IMC
function bmiCalculator(weight, height) {

    // Calcul de l'IMC 
    var bmi = weight / (height * height);
    
    // Retour du résultat arrondi au nombre entier le plus proche
    return Math.round(bmi);
}

