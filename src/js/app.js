let paso = 1;
const pasoInicial = 1;
const pasoFinal = 3;
const cita = {
    id = '',
    nombre: '',
    fecha: '',
    hora:'',
    servicios: []
}
document.addEventListener('DOMContentLoaded', function(){
    iniciarApp();
})


function iniciarApp(){
    mostrarSeccion();//muestra la seccion y lo oculta
    tabs(); //cambia la seccion cuando se presionen los tabs
    botonesPaginador();//oculta y muestra los botones del anterior y siguiente del paginador
    paginaAnterior();
    paginaSiguiente();
    consultarAPI();// consultar API en el backend de php
    idCliente();
    nombreCliente();
    seleccionarFecha();
    seleccionarHora();
    mostrarResumen();
}
function mostrarSeccion(){
    //ocultar la seccion que tenga la clase de mostrar
    const seccionAnterior = document.querySelector('.mostrar');
    if(seccionAnterior){
        seccionAnterior.classList.remove('mostrar');
    }
    //selecionar la sección con el paso..
    const pasoSelector = `#paso-${paso}`;
    const seccion  = document.querySelector(pasoSelector);
    seccion.classList.add('mostrar');
    //quita de su seleccion
    const tabAnterior = document.querySelector('.actual');
    if(tabAnterior){
        tabAnterior.classList.remove('actual');
    }
    


    //agrega el tab de paso 1 y lo quita de su seleccion
    const tab = document.querySelector(`[data-paso="${paso}"]`);
    tab.classList.add('actual')
    
}
function tabs(){
    const botones = document.querySelectorAll('.tabs button');
    botones.forEach(boton=>{
        boton.addEventListener('click', function(e){
            paso = parseInt(e.target.dataset.paso);
            mostrarSeccion();

            botonesPaginador();
        })
    })
}

function botonesPaginador(){
    const paginaAnterior = document.querySelector('#anterior');
    const paginaSiguiente = document.querySelector('#siguiente');

    if(paso === 1){
        paginaAnterior.classList.add('ocultar');
        paginaSiguiente.classList.remove('ocultar');
    }else if(paso === 3){
        paginaAnterior.classList.remove('ocultar');
        paginaSiguiente.classList.add('ocultar');
        mostrarResumen();
    }else{
        paginaAnterior.classList.remove('ocultar');
        paginaSiguiente.classList.remove('ocultar');
    }

    mostrarSeccion();
}

function paginaAnterior(){
    const anterior = document.querySelector('#anterior');
    anterior.addEventListener('click', function(){
        if(paso <= pasoInicial) return
        paso--;
        botonesPaginador()
    })
}

function paginaSiguiente(){
    const siguiente = document.querySelector('#siguiente');
    siguiente.addEventListener('click', function(){
        if(paso >= pasoFinal) return
        paso++;
        botonesPaginador()
    })
}

async function consultarAPI(){
    try {
        const url= '/api/servicios';
        const resultado = await fetch(url);
        const servicios = await resultado.json();
        mostrarServicios(servicios);
    } catch (error) {
        console.log(error)
    }
}

function mostrarServicios(servicios){
    servicios.forEach(servicio=>{
        const{id, nombre, precio} = servicio;

        const nombreServicio = document.createElement('P');
        nombreServicio.classList.add('nombre-servicio');
        nombreServicio.textContent = nombre;

        const precioServicio = document.createElement('P');
        precioServicio.classList.add('precio-servicio');
        precioServicio.textContent = `$${precio}`;

        const servicioDiv = document.createElement('DIV');
        servicioDiv.classList.add('servicio');
        servicioDiv.dataset.idServicio = id;
        servicioDiv.onclick = function(){
            seleccionarServicio(servicio);
        }

        servicioDiv.appendChild(nombreServicio);
        servicioDiv.appendChild(precioServicio);

        document.querySelector('#servicios').appendChild(servicioDiv);

    })
}

function seleccionarServicio(servicio){
    const { id } = servicio
    const { servicios } = cita;
    const divServicio = document.querySelector(`[data-id-servicio="${id}"]`);
    //comprobar si un servicio ya fue agregado
    if(servicios.some(agregado => agregado.id === id)){
        //eliminarlo
        cita.servicios = servicios.filter(agregado => agregado.id !== id);
        divServicio.classList.remove('seleccionado');
    }else{
        //Agregarlo
        cita.servicios = [...servicios, servicio];
        divServicio.classList.add('seleccionado');
    }

    //console.log(cita);
    
}
function idCliente(){
    cita.id = document.querySelector('#id').value;
    
}

function nombreCliente(){
    cita.nombre = document.querySelector('#nombre').value;
    
}

function seleccionarFecha(){
    const inputFecha = document.querySelector('#fecha');
    inputFecha.addEventListener('input',function(e){
        const dia = new Date(e.target.value).getUTCDay();
        if([6,0].includes(dia)){
            e.target.value = '';
            mostrarAlertas("Sabado y Domingo no atendemos","error",".formulario");
        }else{
            cita.fecha = e.target.value;
        }
    })
}

function seleccionarHora(){
    const inputHora = document.querySelector('#hora');
    inputHora.addEventListener('input',function(e){
        const horaCita = e.target.value;
        const hora = horaCita.split(":")[0];
        if(hora < 10 || hora > 18){
            e.target.value='';
            mostrarAlertas('Hora no Validas','error','.formulario');
        }else{
            cita.hora = e.target.value;
            //console.log(cita);
        }
    })
}

function mostrarAlertas(mensaje,tipo, elemento, desaparecer = true){
    //previene a que se repita la alerta
    const alertarepe = document.querySelector('.alerta');
    if(alertarepe){
        alertarepe.remove();
    }
    
    const alerta = document.createElement('DIV');
    alerta.textContent = mensaje;
    alerta.classList.add('alerta');
    alerta.classList.add(tipo);


    const contenedor = document.querySelector(elemento);
    contenedor.appendChild(alerta);

    if(desaparecer){
        //se cierra la alerta 
        setTimeout(()=>{
            alerta.remove();
        },3000);
    }
}

function mostrarResumen(){
    const resumen = document.querySelector('.contenido-resumen');
    //Limpiar el contenido resumen
    while(resumen.firstChild){
        resumen.removeChild(resumen.firstChild);
    }
    if(Object.values(cita).includes('') || cita.servicios.length === 0){
        mostrarAlertas('Faltan datos de Servicios fecha u hora','error','.contenido-resumen',false);
        return
    }

    //formatear el div de resumen
    const{nombre,fecha,hora,servicios} = cita

    //Formatear la fecha en español
    const fechaObj = new Date(fecha);
    const dia = fechaObj.getDay() + 2;
    const mes = fechaObj.getMonth();
    const year = fechaObj.getFullYear();
    
    const fechaUTC = new Date(Date.UTC(year,mes,dia));
    const opciones = {weekday:'long', year:'numeric', month:'long', day:'numeric'};
    const fechaFormateada = fechaUTC.toLocaleDateString('es-AR', opciones);

    
    //creando heading para los titulos 
    const headigServicio = document.createElement('H3');
    headigServicio.textContent = "Resumen de Servicios";
    resumen.appendChild(headigServicio);

    servicios.forEach(servicio =>{
        const{id,precio,nombre} = servicio;
        const contenedorServicio = document.createElement('DIV');
        contenedorServicio.classList.add('contenedor-servicio');

        const textoServicio  = document.createElement('P');
        textoServicio.textContent = nombre;

        const precioServicio = document.createElement('P');
        precioServicio.innerHTML=`<span>Precio: </span>$${precio}`;

        contenedorServicio.appendChild(textoServicio);
        contenedorServicio.appendChild(precioServicio);

        resumen.appendChild(contenedorServicio);
    })

     //creando heading para los titulos 
    const headiginformacioCli = document.createElement('H3');
    headiginformacioCli.textContent = "Resumen de Cita";
    resumen.appendChild(headiginformacioCli);

    const nombreCliente = document.createElement('P');
    nombreCliente.innerHTML= `<span>Nombre: </span>${nombre}`;

    const fechaCita = document.createElement('P');
    fechaCita.innerHTML = `<span>fecha: </span>${fechaFormateada}`;

    const horaCita = document.createElement('P');
    horaCita.innerHTML = `<span>hora: </span>${hora} horas`;

    const botonReservar = document.createElement('BUTTON');
    botonReservar.textContent = 'Recervar Cita';
    botonReservar.classList.add('boton');
    botonReservar.onclick = reservarCita;

    resumen.appendChild(nombreCliente);
    resumen.appendChild(fechaCita);
    resumen.appendChild(horaCita);
    resumen.appendChild(botonReservar);
}

async function reservarCita(){
    const{nombre,fecha,hora,servicios,id} = cita;

    const servicioId = servicios.map(servicio => servicio.id);

    const datos = new FormData();
    
    datos.append('fecha', fecha);
    datos.append('hora', hora);
    datos.append('usuarioId', id);
    datos.append('servicios', servicioId);

    //console.log([...datos]);
    try {
        //peticion hacia la api
        const url = "/api/citas";
    
        const respuesta = await fetch(url, {
            method: 'POST',
            body: datos
        });
    
        const resultado = await respuesta.json();
        console.log(resultado);
    
        if(resultado.resultado){
            Swal.fire({
            title: "Cita Creada",
            text: "Tu Cita fue Creada Correctamente",
            icon: "success",
            button: "OK"
            }).then(()=>{
              setTimeout(()=>{
                    window.location.reload();
                },3000); 
            });
        }  
    } catch (error) {
        Swal.fire({
        icon: "error",
        title: "Error",
        text: "Hubo un error al guardar la cita"
        
        });
    }
}