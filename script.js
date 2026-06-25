let empleados=[];

function obtenerBruto(categoria){

switch(categoria){
    case "A":
        return 1840;

    case "B":
        return 1080;

    case "C":
        return 2000;

    default:
        return 0;
    }
}

function calcularLiquidacion(categoria, antiguedad){
let bruto=obtenerBruto(categoria);
let jubilacion=bruto*11/100;
let sindicato=bruto*4/100;
let obraSocial=bruto*3/100;
let premio=0;

if(antiguedad>17){
    premio=100;
}

let neto=bruto + premio - jubilacion - sindicato - obraSocial;

return{
        bruto,
        jubilacion,
        sindicato,
        obraSocial,
        premio,
        neto
    };
}

function agregarEmpleado(){

let nombre=document.getElementById("nombre").value;

let categoria=document.getElementById("categoria").value;

let antiguedad=parseInt(document.getElementById("antiguedad").value);

if(nombre === "" ||categoria === "" ||isNaN(antiguedad)){
    alert("Complete todos los campos");
return;
}

let liquidacion=calcularLiquidacion(categoria, antiguedad);

let empleado={
    nombre: nombre,
    categoria: categoria,
    antiguedad: antiguedad,
    bruto: liquidacion.bruto,
    jubilacion: liquidacion.jubilacion,
    sindicato: liquidacion.sindicato,
    obraSocial: liquidacion.obraSocial,
    premio: liquidacion.premio,
    neto: liquidacion.neto
};

empleados.push(empleado);

mostrarTabla(empleados);

document.getElementById("nombre").value="";
document.getElementById("categoria").value="";
document.getElementById("antiguedad").value="";
}

function mostrarTabla(lista){

let tabla=document.getElementById("tablaEmpleados");

tabla.innerHTML = "";

lista.forEach(emp => {

let clase="";

    if(emp.antiguedad < 15){
        clase="rojo";
    }
    else if(emp.antiguedad > 20){
            clase="azul";
    }

    tabla.innerHTML += `
        <tr class="${clase}">
            <td>${emp.nombre}</td>
            <td>${emp.categoria}</td>
            <td>${emp.antiguedad}</td>
            <td>$${emp.bruto.toFixed(2)}</td>
            <td>$${emp.jubilacion.toFixed(2)}</td>
            <td>$${emp.sindicato.toFixed(2)}</td>
            <td>$${emp.obraSocial.toFixed(2)}</td>
            <td>$${emp.premio.toFixed(2)}</td>
            <td>$${emp.neto.toFixed(2)}</td>
        </tr>
        `;
    });
}

function mostrarTodos(){
    mostrarTabla(empleados);
}

function mostrarCategoriaA(){

let categoriaA =
    empleados.filter(emp =>
        emp.categoria === "A"
    );

mostrarTabla(categoriaA);
}

function mostrarNetosMayores(){

let lista =
    empleados.filter(emp =>
        emp.neto > 1200
    );

    mostrarTabla(lista);
}

function mostrarAntiguedadMayor6(){

let lista =
    empleados.filter(emp =>
        emp.antiguedad > 6
    );

    mostrarTabla(lista);
}

function buscarEmpleado(){

let nombre = document.getElementById("buscarNombre").value.toLowerCase();

let empleado = empleados.find(emp => emp.nombre.toLowerCase().includes(nombre));

let resultado = document.getElementById("resultadoBusqueda");

if(empleado){

    resultado.innerHTML = `
    <h3>Empleado Encontrado</h3>

    Nombre: ${empleado.nombre}<br>
    Categoría: ${empleado.categoria}<br>
    Antigüedad: ${empleado.antiguedad}<br>
    Bruto: $${empleado.bruto.toFixed(2)}<br>
    Jubilación: $${empleado.jubilacion.toFixed(2)}<br>
    Sindicato: $${empleado.sindicato.toFixed(2)}<br>
    Obra Social: $${empleado.obraSocial.toFixed(2)}<br>
    Premio: $${empleado.premio.toFixed(2)}<br>
    Neto: $${empleado.neto.toFixed(2)}
    `;
    }

else{
    resultado.innerHTML = "<h3>Empleado no encontrado</h3>";
    }
}

function mostrarEstadisticas(){

let sueldoCategoriaC = empleados
        .filter(emp => emp.categoria === "C")
        .reduce(
            (acum, emp) =>
                acum + emp.neto,
            0
        );

let cantidadA =
        empleados.filter(
            emp => emp.categoria === "A"
        ).length;

let cantidadB =
        empleados.filter(
            emp => emp.categoria === "B"
        ).length;

let cantidadC =
        empleados.filter(
            emp => emp.categoria === "C"
        ).length;

document.getElementById("estadisticas").innerHTML = `

    <h2>Estadísticas</h2>

    <p>Total neto categoría C: ${sueldoCategoriaC.toFixed(2)}</p>
    <p>Cantidad categoría A: ${cantidadA}</p>
    <p>Cantidad categoría B: ${cantidadB}</p>
    <p>Cantidad categoría C:${cantidadC}</p>
    `;
}