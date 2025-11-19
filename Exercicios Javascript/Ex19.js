// Array de números
const numeros = [1, 2, 3, 4, 5];

// Use reduce para somar todos os números
const soma = numeros.reduce((acumulador, atual) => acumulador+atual );

// Array de idades
const idades = [25, 30, 18, 45, 22, 35];

// Use reduce para encontrar a maior idade
const maiorIdade = idades.reduce((maior, atual) => {
  return atual > maior ? atual:maior;
});

// Array de frutas
const frutas = ["maçã", "banana", "maçã", "laranja", "banana", "maçã"];

// Use reduce para contar ocorrências
const contagem = frutas.reduce((contador, fruta) => {
    contador[fruta] = (contador[fruta] || 0) + 1;
    return contador;
}, {});