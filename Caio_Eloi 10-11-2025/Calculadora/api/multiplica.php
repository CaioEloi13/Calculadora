<?php
$input = json_decode(file_get_contents('php://input'), true);
$a = $input['a'] ?? 0;
$b = $input['b'] ?? 0;
$resultado = $a * $b;
header('Content-Type: application/json');
echo json_encode(['resultado' => $resultado]);
?>