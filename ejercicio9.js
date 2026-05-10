function contarPares(){

    let texto = document.getElementById("lista").value;

    let numeros = texto.split(",");

    let contador = 0;

    for(let i = 0; i < numeros.length; i++){

        let numero = Number(numeros[i]);

        if(numero % 2 == 0){

            contador++;

        }

    }

    document.getElementById("resultado").innerHTML =
    "Cantidad de números pares: " + contador;

}