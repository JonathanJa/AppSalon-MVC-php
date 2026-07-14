<?php

function debuguear($variable) : string {
    echo "<pre>";
    var_dump($variable);
    echo "</pre>";
    exit;
}

// Escapa / Sanitizar el HTML
function s($html) : string {
    $s = htmlspecialchars($html);
    return $s;
}

//function que retorna si el usuario esta autenticado
function isAuth(): void{
    if(!isset($_SESSION['login'])){
        header('Location: /');
    }
}

//funcion para que solo el administrador pueda eliminar los servicios
function isAdmin():void{
    if(!isset($_SESSION['admin'])){
        header('Location: /');
    }
}


//functio para sumar
function esUltimo(string $actual, string $proximo):bool{
    if($actual!==$proximo){
        return true;
    }
    return false;
}