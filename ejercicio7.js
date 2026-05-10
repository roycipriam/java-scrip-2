function calcularDescuento(){

    let precio = Number(document.getElementById("precio").value);

    let descuento = Number(document.getElementById("descuento").value);

    let totalDescuento = precio * (descuento / 100);

    let precioFinal = precio - totalDescuento;

    document.getElementById("resultado").innerHTML =
    "Precio final: S/ " + precioFinal;

}