<?php
include 'db.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
  $sql = "SELECT * FROM products";
  $result = $conn->query($sql);
  $products = [];
  while ($row = $result->fetch_assoc()) {
    $products[] = $row;
  }
  echo json_encode($products);
} elseif ($method === 'POST') {
  $data = json_decode(file_get_contents('php://input'), true);
  $name = $data['name'];
  $quantity = $data['quantity'];
  $import_price = $data['import_price'];
  $selling_price = $data['selling_price'];

  $stmt = $conn->prepare("INSERT INTO products (name, quantity, import_price, selling_price) VALUES (?, ?, ?, ?)");
  $stmt->bind_param("sidd", $name, $quantity, $import_price, $selling_price);

  if ($stmt->execute() === TRUE) {
    echo json_encode(['status' => 'success']);
  } else {
    echo json_encode(['status' => 'error', 'message' => $stmt->error]);
  }
  $stmt->close();
}

$conn->close();
?>
