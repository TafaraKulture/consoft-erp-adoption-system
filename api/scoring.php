<?php
session_start();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $score = $_POST['score'] ?? 0;
    $user_id = $_SESSION['user_id'] ?? 0;
    
    // Mock save (would save to database in production)
    $response = [
        'status' => 'success',
        'message' => 'Score saved successfully',
        'score' => $score,
        'rank' => 2
    ];
    
    header('Content-Type: application/json');
    echo json_encode($response);
}
?>