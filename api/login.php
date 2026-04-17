<?php
session_start();
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';
    
    // Demo credentials (for testing without database)
    if ($username === 'admin' && $password === 'admin123') {
        $_SESSION['user_id'] = 1;
        $_SESSION['username'] = $username;
        echo json_encode(['status' => 'success', 'message' => 'Login successful']);
        exit;
    }
    
    echo json_encode(['status' => 'error', 'message' => 'Invalid credentials']);
}
?>