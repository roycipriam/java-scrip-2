function tabla(){

    let numero = Number(document.getElementById("numero").value);

    let texto = "";

    for(let i = 1; i <= 10; i++){

        texto += numero + " x " + i + " = " + (numero * i) + "<br>";

    }

    document.getElementById("resultado").innerHTML = texto;

}