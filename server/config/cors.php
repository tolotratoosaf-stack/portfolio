<?php
    $origin = "http://localhost:5173";

    header("Access-Control-Allow-Origin: $origin");
    header("Access-Control-Allow-Credentials: true");

    header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");

    header("Access-Control-Allow-Headers: Content-Type, Authorization");

    header("Content-Type: application/json; charset=utf-8");

    // Gestion de la requête preflight
    if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
        http_response_code(204);
        exit;
    }
?>