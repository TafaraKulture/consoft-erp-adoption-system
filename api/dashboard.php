<?php
session_start();

// Mock dashboard data
$data = [
    'activeUsers' => 87,
    'adoptionRate' => 78,
    'trainingCompletion' => 65,
    'avgScore' => 84,
    'activities' => [
        ['user' => 'John Doe', 'lastLogin' => '2 hours ago', 'completed' => 3, 'score' => 85],
        ['user' => 'Jane Smith', 'lastLogin' => '30 min ago', 'completed' => 4, 'score' => 92]
    ]
];

header('Content-Type: application/json');
echo json_encode($data);
?>