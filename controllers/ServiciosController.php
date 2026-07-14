<?php

namespace Controllers;

use Model\Servicio;
use MVC\Router;

class ServiciosController{
    public static function index(Router $router){
        if(!isset($_SESSION)) 
        { 
            session_start(); 
        }
        isAdmin();

        $servicio = Servicio::all();

        $router->render('servicios/index',[
            'nombre' => $_SESSION['nombre'],
            'servicios' => $servicio
        ]);
    }
    public static function crear(Router $router){
        if(!isset($_SESSION)) 
        { 
            session_start(); 
        }
        isAdmin();
        $servicio = new Servicio;
        $alertas = [];
        if($_SERVER['REQUEST_METHOD'] === 'POST'){
            $servicio->sincronizar($_POST);
            $alertas = $servicio->validarAlerta();
            if(empty($alertas)){
                $servicio->guardar();
                header('Location: /servicios');
            }
        }
        $router->render('servicios/crear',[
            'nombre' => $_SESSION['nombre'],
            'servicio' => $servicio,
            'alerta' => $alertas 
        ]);
        
    }
    public static function actualizar(Router $router){
        if(!isset($_SESSION)) 
        { 
            session_start(); 
        }
        isAdmin();
        if(!is_numeric($_GET['id'])) return;
        $servicio = Servicio::find($_GET['id']);
        $alertas = [];
        
        if($_SERVER['REQUEST_METHOD'] === 'POST'){
            $servicio->sincronizar($_POST);
            $alertas = $servicio->validarAlerta(); 
            if(empty($alertas)){
                $servicio->guardar();
                header('Location: /servicios');
            }
            
        }

        $router->render('servicios/actualizar',[
            'nombre' => $_SESSION['nombre'],
            'servicio' => $servicio,
            'alerta' => $alertas
        ]);
      
    }
    public static function eliminar(){
        if(!isset($_SESSION)) 
        { 
            session_start(); 
        }
        isAdmin();
        if($_SERVER['REQUEST_METHOD'] === 'POST'){
            $id = $_POST['id'];
            $servicio= Servicio::find($id);
            $servicio->eliminar();
            header('Location: /servicios');
        }
      
    }
}