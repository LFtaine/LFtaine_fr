<?php
// Connexion à la base de données (une seule connexion réutilisée).
// Sur la VM : les identifiants sont lus dans /etc/lftaine/config.php (hors du dépôt GitHub).
// Sur ton PC : ce fichier n'existe pas, donc on se rabat sur ta base locale.

function db(): PDO
{
    static $pdo = null;

    if ($pdo === null) {
        $fichier = '/etc/lftaine/config.php';
        $cfg = file_exists($fichier) ? require $fichier : [
            'dsn'  => 'mysql:host=localhost;dbname=lftaine;charset=utf8mb4',
            'user' => 'root',
            'pass' => '',
        ];

        $pdo = new PDO($cfg['dsn'], $cfg['user'] ?? null, $cfg['pass'] ?? null, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }

    return $pdo;
}
