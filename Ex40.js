/*  Faça uma função que receba como parâmetro um vetor de notas e mostre os conceitos de cada uma de modo que
de 0,0 a 4,9 seja atribuído o conceito D,
de 5,0 a 6,9 seja atribuído o conceito C, 
de 7,0 a 8,9 o conceito B, 
de 9,0 a 10,0 o conceito A. */

function listNot(notas) {

    for (const nota of notas) {

        if (nota < 0 || nota > 10) {
            console.log(`Nota ${nota}: nota inválida`);

        } else if (nota >= 9) {
            console.log(`Nota ${nota}: conceito: A `);

        } else if (nota >= 7) {
            console.log(`Nota ${nota}: conceito: B `);

        } else if (nota >= 5) {
            console.log(`Nota ${nota}: conceito: C `);
        } else {
            console.log(`Nota ${nota}: conceito: D`);

        }
    }
} listNot([10, 9, 8.95, 6.99, 0, -1, 19]);
