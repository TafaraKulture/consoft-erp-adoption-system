<?php
session_start();

$modules = [
    'finance' => [
        'title' => 'Finance Training',
        'modules' => [
            ['id' => 1, 'name' => 'System Navigation', 'duration' => '15 min'],
            ['id' => 2, 'name' => 'Data Entry', 'duration' => '20 min'],
            ['id' => 3, 'name' => 'Reports', 'duration' => '18 min'],
            ['id' => 4, 'name' => 'Advanced Features', 'duration' => '25 min']
        ]
    ],
    'warehouse' => [
        'title' => 'Warehouse Training',
        'modules' => [
            ['id' => 1, 'name' => 'Inventory Basics', 'duration' => '15 min'],
            ['id' => 2, 'name' => 'Stock Management', 'duration' => '20 min'],
            ['id' => 3, 'name' => 'Order Processing', 'duration' => '18 min'],
            ['id' => 4, 'name' => 'Advanced Inventory', 'duration' => '25 min']
        ]
    ]
];

header('Content-Type: application/json');
echo json_encode($modules);
?>