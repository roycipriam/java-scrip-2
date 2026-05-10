function convertir(){

    let celsius = Number(document.getElementById("celsius").value);

    let fahrenheit = (celsius * 9/5) + 32;

    document.getElementById("resultado").innerHTML =
    "Temperatura en Fahrenheit: " + fahrenheit + " °F";

}