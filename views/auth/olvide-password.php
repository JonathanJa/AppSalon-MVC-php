<h1 class="nombre-pagina">Olvide Password</h1>
<p class="descripcion-pagina">Reestablece tu password escribiendo tu email a continuación</p>
<?php 


    include_once __DIR__.'/../templates/alertas.php';

?>
<form action="/olvide" method="post" class="formulario">
    <div class="campo">
        <label for="correo">Correo</label>
        <input type="email" id="correo" name="email" placeholder="Tu correo">
    </div>
    
    <input type="submit" class="boton" value="Enviar Instrucciones">
</form>

<div class="acciones">
    <a href="/">¿Ya tienes una cuenta? Inica Sesión</a>
    <a href="/crear-cuenta">¿Aún no tienes una cuenta? Crear Una</a>
</div>