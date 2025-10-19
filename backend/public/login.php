<?php

require_once __DIR__ . '/../vendor/autoload.php';

use App\User;
use App\Config;
use Firebase\JWT\JWT;

header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Method Not Allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (empty($data['email']) || empty($data['password'])) {
    http_response_code(400);
    echo json_encode(['message' => 'Email and password are required']);
    exit;
}

$user = new User();
$foundUser = $user->findByEmail($data['email']);

if (!$foundUser || !password_verify($data['password'], $foundUser['password'])) {
    http_response_code(401);
    echo json_encode(['message' => 'Invalid credentials']);
    exit;
}

$config = Config::getInstance();
$secretKey = $config->jwtSecret;

$payload = [
    'iss' => "your-app-name", // Issuer
    'aud' => "your-app-name", // Audience
    'iat' => time(), // Issued at
    'exp' => time() + (60 * 60), // Expiration time (1 hour)
    'data' => [
        'id' => $foundUser['id'],
        'role' => $foundUser['role']
    ]
];

$jwt = JWT::encode($payload, $secretKey, 'HS256');

echo json_encode(['token' => $jwt]);
