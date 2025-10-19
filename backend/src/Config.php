<?php

namespace App;

use Dotenv\Dotenv;

class Config {
    private static $instance = null;
    public $dbHost;
    public $dbName;
    public $dbUser;
    public $dbPass;
    public $jwtSecret;

    private function __construct() {
        $dotenv = Dotenv::createImmutable(__DIR__ . '/..');
        $dotenv->load();

        $this->dbHost = $_ENV['DB_HOST'];
        $this->dbName = $_ENV['DB_NAME'];
        $this->dbUser = $_ENV['DB_USER'];
        $this->dbPass = $_ENV['DB_PASS'];
        $this->jwtSecret = $_ENV['JWT_SECRET'];
    }

    public static function getInstance() {
        if (!self::$instance) {
            self::$instance = new Config();
        }
        return self::$instance;
    }
}
