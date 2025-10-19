<?php

require_once __DIR__ . '/../vendor/autoload.php'; // This will be created by Composer

use App\User;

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

if ($user->findByEmail($data['email'])) {
    http_response_code(409);
    echo json_encode(['message' => 'Email already in use']);
    exit;
}

if ($user->create($data['email'], $data['password'], $data['role'] ?? 'sales')) {
    http_response_code(201);
    echo json_encode(['message' => 'User created successfully']);
} else {
    http_response_code(500);
    echo json_encode(['message' => 'Failed to create user']);
}
