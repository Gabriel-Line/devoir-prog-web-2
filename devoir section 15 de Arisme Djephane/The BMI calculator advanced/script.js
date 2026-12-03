
function bmiCalculator(weight, height) {
    // 1. Calcul de l'IMC
    var bmi = weight / (height * height);
    
    // 2. Conditions pour renvoyer le bon message selon l'IMC
    if (bmi < 18.5) {
        return "Your BMI is " + bmi + ", so you are underweight.";
    }
    
    if (bmi >= 18.5 && bmi <= 24.9) {
        return "Your BMI is " + bmi + ", so you have a normal weight.";
    }
    
    if (bmi > 24.9) {
        return "Your BMI is " + bmi + ", so you are overweight.";
    }
}


 