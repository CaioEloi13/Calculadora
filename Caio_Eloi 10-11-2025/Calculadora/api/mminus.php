<?php
require_once 'db.php';
$input = json_decode(file_get_contents('php://input'), true);
$valor = $input['valor'] ?? 0;
$novo = getMemoria() - $valor;
setMemoria($novo);
header('Content-Type: application/json');
echo json_encode(['memoria' => $novo]);
?>