let sommaDispari = 0;
let sommaPari = 0;

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {
        console.log(i);
    } else {
        sommaDispari = sommaDispari + i;
        sommaPari++
    }

}

console.log(`sommaDispari = ${sommaDispari}`);
console.log(`sommaPari = ${sommaPari}`);
console.log(`risultato media = ${sommaDispari / sommaPari}`);