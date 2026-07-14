<?php
namespace Controllers;

use Model\Cita;
use Model\CitasServicios;
use Model\Servicio;

class APIController{
    public static function index(){
        $servicios = Servicio::all();
        echo json_encode($servicios);
    }

    public static function guardar(){
        //almacena la cita y devuelve el ID
        $cita = new Cita($_POST);
        $resultado = $cita->guardar();
        $id = $resultado['id'];

        //almacena la cita y el servicio 
        $idServicios = explode("," , $_POST['servicios']);

        //almacena los servicios con la Id de las citas
        foreach($idServicios as $idServicio ){
            $args = [
                'citaId' => $id,
                'servicioId' =>$idServicio
            ];

            $citaServicio = new CitasServicios($args);
            $citaServicio->guardar();
        }
        //retorna una respuesta

        echo json_encode(['resultado' => $resultado]);
    }

    public static function eliminar(){
        if($_SERVER['REQUEST_METHOD'] === 'POST'){
            $id = $_POST['id'];
            $cita = Cita::find($id);
            $cita->eliminar();
            header('Location:' . $_SERVER['HTTP_REFERER']);
        }
    }
}