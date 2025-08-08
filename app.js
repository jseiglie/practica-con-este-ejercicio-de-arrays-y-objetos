/*
1. suma de todos los numeros de luckyNumbers y su promedio
2. suma de todos los numeros de luckyNumbers pero solo de los numeros pares y su promedio
3. suma de todos los numeros de luckyNumbers pero solo de los numeros impares y su promedio
4. suma de todos los luckyNumbers pero los numeros de Pepe valen el doble y su promedio
5. contar las veces que se repite el mismo numero
6. contar las veces que se repite el mismo numero pero solo de los numeros pares
7. contar las veces que se repite el mismo numero pero solo de los numeros impares
8. contar las veces que se repite el mismo nombre
9. buscar numero mas alto y decir de quien es
10. buscar numero mas bajo y decir de quien es
11. buscar numero mas alto y decir de quien es pero solo de los numeros pares
12. buscar numero mas bajo y decir de quien es pero solo de los numeros impares

Final: retornar todo en un objeto, los items del 1 al 4 y 9-12 deberan de devolver un objeto que tenga como propiedades los dos elementos que piden ej: {suma: 10, promedio: 5}, los items del 5 al 8 deberan de estar en el objeto padre
*/

const newData = [{ name: 'John', luckyNumbers: [1, 2, 3] }, { name: 'Jane', luckyNumbers: '2' }, { name: 'Doe', luckyNumbers: [7, 8, 9] }, 
{ name: 'Smith', luckyNumbers: [10, 11, 12] }, { name: 'Doe', luckyNumbers: [13, 14, 15] }, { name: 'Smith', luckyNumbers: 5 }, 
{ name: 'Doe', luckyNumbers: [19, 20, 21] }, { name: 'Smith', luckyNumbers: [22, 23, 24] }, { name: 'Doe', luckyNumbers: [25, 26, 27] }, 
{ name: 'Smith', luckyNumbers: [28, 29, 30] }, { name: 'Doe', luckyNumbers: [31, 32, 33] }, { name: 'Smith', luckyNumbers: [34, 35, 36] }, 
{ name: 'Doe', luckyNumbers: [37, 38, 39] }, { name: 'Pepe', luckyNumbers: ['5', '7', '11'] }]