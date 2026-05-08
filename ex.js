const bmiCalculator = (peso, altezza) => peso/Math.pow(altezza,2);
console.log("Il mio BMI è: ",Math.round(bmiCalculator(60, 1.72)*100)/100);
console.log("Il mio BMI fixato è: ",bmiCalculator(60, 1.72).toFixed(2));
