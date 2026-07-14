<?php
namespace Model;

class Usuario extends ActiveRecord{
    protected static $tabla = 'usuarios';
    protected static $columnasDB = ['id','token','confirmado','admin','telefono','email','apellido','nombre','password'];
    public $id;
    public $token;
    public $confirmado;
    public $admin;
    public $telefono;
    public $email;
    public $apellido;
    public $nombre;
    public $password;

    public function __construct($arg = [])
    {
        $this->id = $arg['id'] ?? null;
        $this->token = $arg['token'] ?? 0;
        $this->confirmado = $arg['confirmado'] ?? '';
        $this->admin = $arg['admin'] ?? '';
        $this->telefono = $arg['telefono'] ?? '';
        $this->email = $arg['email'] ?? '';
        $this->apellido = $arg['apellido'] ?? '';
        $this->nombre = $arg['nombre'] ?? '';
        $this->password = $arg['password'] ?? '';
    }

    public function validarNuevaCuenta(){
        if(!$this->nombre){
            self::$alertas['error'][] = "El nombre del Cliente es Obligatorio";
        }
        if(!$this->apellido){
            self::$alertas['error'][] = "El Apellido del Cliente es Obligatorio";
        }
        if(!$this->telefono){
            self::$alertas['error'][] = "El Telefono del Cliente es Obligatorio";
        }
        if(!$this->email){
            self::$alertas['error'][] = "El Email del Cliente es Obligatorio";
        }
        if(!$this->password){
            self::$alertas['error'][] = "El Password del Cliente es Obligatorio";
        }
        if(strlen($this->password) < 6){
            self::$alertas['error'][] = "El Password debe contener al menos 6 caracteres";
        }

        return self::$alertas;
    }

    public function validarLogin(){
        if(!$this->email){
            self::$alertas['error'][] = "El email es obligatorio";
        }
        if(!$this->password){
            self::$alertas['error'][] = "El Password es obligatorio";
        }

        return self::$alertas;
    }

    public function validarEmail(){
        if(!$this->email){
            self::$alertas['error'][] = "El email es obligatorio";
        }
        return self::$alertas;
    }

    public function validarPassword(){
        if(!$this->password){
            self::$alertas['error'][] = "El Password es Incorrecto";
        }
        if(!$this->password < 6){
            self::$alertas['error'][] = "El Password debe contener mas de 6 caracteres";
        }
    }

    public function existeUsuario(){
        $query = "SELECT * FROM ". self::$tabla . " WHERE email = '".$this->email."' LIMIT 1 ";

        $resultado = self::$db->query($query);

        if($resultado->num_rows){
            self::$alertas['error'][] = "El usuario ya existe";
        }

        return $resultado;
    }

    public function hashPassword(){
        $this->password = password_hash($this->password, PASSWORD_BCRYPT);
    }

    public function crearToken(){
        $this->token = uniqid();
    }

    public function ComprobarPasswordAndVerificado($password){
        $resultado = password_verify($password,$this->password);
        
        if(!$resultado || !$this->confirmado){
            
            self::$alertas['error'][] = "La contraseña es incorrecta o el usuario no esta verificado";
        }else{
            return true;
        }
    }

    
}