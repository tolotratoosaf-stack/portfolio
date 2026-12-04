<?php
    require_once __DIR__ . "/cors.php";

    $host = "localhost";
    $dbname = "test_exercice";
    $charset = "utf8mb4";
    $user = "root";
    $mdp = "";

    try {
        $pdo = new PDO(
            "mysql:host=$host;dbname=$dbname;charset=$charset",
            $user,
            $mdp,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
            ]
        );
    } catch (PDOException $e) {
        http_response_code(500);
        header("Content-Type: application/json");
        echo json_encode([
            "success" => false,
            "message" => "Erreur de connexion"
        ]);
        exit;
    }

    function getData(string $sql, array $params = []):array {
        $STMT = $GLOBALS['pdo'] -> prepare($sql);
        $params === [] ? $STMT -> execute() : $STMT -> execute($params);

        return $STMT -> fetchAll();
    }
?>