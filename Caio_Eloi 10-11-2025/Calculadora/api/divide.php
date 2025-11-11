<?php
$input = json_decode(file_get_contents('php://input'), true);
$a = $input['a'] ?? 0;
$b = $input['b'] ?? 1;
$resultado = $b != 0 ? $a / $b : 0;
header('Content-Type: application/json');
echo json_encode(['resultado' => $resultado]);
?>