/* Ler um vetor de números inteiros e imprimir quantos são pares e quantos são ímpares. */

numeros = [19, 62, 33, 41, 85, 64, 100, 35];
let pares = 0;
let impares = 0;

for (const numero of numeros) {

    if (numero % 2 === 0) {
        pares++;
    } else {
        impares++;
    }
}
console.log( `Numeros pares, ${pares}`);
console.log(`Numeros impares, ${impares}`);