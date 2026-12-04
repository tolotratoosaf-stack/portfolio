<?php
    header("Content-Type: application/json; charset=utf-8");

    require_once __DIR__ . "/../config/config.php";

    $method = $_SERVER['REQUEST_METHOD'];

    if($method === "GET") {
        try {
            $sql = 'SELECT * FROM etudiant';
            $etudiant = getData($sql,[]);

            http_response_code(200);

            echo json_encode([
                "success" => true,
                "message" => "Liste des étudiants récupérée.",
                "data" => $etudiant
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                "success" => false,
                "message" => "Une erreur est survenue lors de la récupération des étudiants."
            ]);
        }
    } else {
        http_response_code(405);

        header("Allow: GET");
        
        echo json_encode([
            "success" => false,
            "message" => "Method Not Allowed."
        ]);
    }
?>