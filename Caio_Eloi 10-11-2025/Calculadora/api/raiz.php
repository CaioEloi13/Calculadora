<?php
$input = json_decode(file_get_contents('php://input'), true);
$valor = $input['valor'] ?? 0;
$resultado = $valor >= 0 ? sqrt($valor) : 0;
header('Content-Type: application/json');
echo json_encode(['resultado' => $resultado]);
?>