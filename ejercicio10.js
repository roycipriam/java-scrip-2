function evaluar(){

    let promedio = Number(document.getElementById("promedio").value);

    let nivel = "";

    if(promedio < 11){

        nivel = "Bajo";

    }else if(promedio < 14){

        nivel = "Regular";

    }else if(promedio < 17){

        nivel = "Bueno";

    }else{

        nivel = "Excelente";

    }

    document.getElementById("resultado").innerHTML =
    "Nivel de rendimiento: " + nivel;

}