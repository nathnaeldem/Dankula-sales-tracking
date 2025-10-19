<?php

namespace App;

use PDO;
use PDOException;

class Database {
    private static $instance = null;
    private $conn;

    private function __construct() {
        $config = Config::getInstance();
        $dsn = 'mysql:host=' . $config->dbHost . ';dbname=' . $config->dbName;
        try {
            $this->conn = new PDO($dsn, $config->dbUser, $config->dbPass);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $e) {
            // In a real app, you would log this error, not just echo it
            die('Connection failed: ' . $e->getMessage());
        }
    }

    public static function getInstance() {
        if (!self::$instance) {
            self::$instance = new Database();
        }
        return self::$instance;
    }

    public function getConnection() {
        return $this->conn;
    }
}
