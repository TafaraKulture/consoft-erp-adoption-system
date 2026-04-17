<?php
$host = "localhost";
$db_name = "consoft_erp"; // Ensure this matches the DB name you just created
$username = "root";
$password = ""; // XAMPP default is empty

try {
    $conn = new PDO("mysql:host=$host;dbname=$db_name", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}
?>