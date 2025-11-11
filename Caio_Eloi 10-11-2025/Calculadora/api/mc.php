<?php
require_once 'db.php';
setMemoria(0);
header('Content-Type: application/json');
echo json_encode(['memoria' => 0]);
?>