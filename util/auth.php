<?php
// Session sécurisée et petites aides d'authentification.
// À inclure tout en haut de chaque page, AVANT le moindre affichage (avant <!DOCTYPE html>),
// car la session doit être démarrée avant que le serveur envoie du HTML.

if (session_status() === PHP_SESSION_NONE && !headers_sent()) {
    $https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    session_set_cookie_params([
        'lifetime' => 0,          // le cookie disparaît à la fermeture du navigateur
        'path'     => '/',
        'secure'   => $https,     // cookie envoyé seulement en HTTPS quand le site est en HTTPS
        'httponly' => true,       // invisible pour le JavaScript
        'samesite' => 'Lax',
    ]);
    session_start();
}

/** Échappe un texte avant de l'afficher dans une page HTML. */
function h(string $texte): string
{
    return htmlspecialchars($texte, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Envoie le visiteur vers une autre page et arrête le script. */
function rediriger(string $url): never
{
    header('Location: ' . $url);
    exit;
}

/** Retourne ['id' => ..., 'username' => ...] si quelqu'un est connecté, sinon null. */
function utilisateur_connecte(): ?array
{
    if (!empty($_SESSION['user_id']) && !empty($_SESSION['username'])) {
        return ['id' => (int) $_SESSION['user_id'], 'username' => (string) $_SESSION['username']];
    }
    return null;
}

/** Marque l'utilisateur comme connecté (et change l'identifiant de session). */
function connecter_utilisateur(int $id, string $username): void
{
    session_regenerate_id(true);
    $_SESSION['user_id'] = $id;
    $_SESSION['username'] = $username;
}

/** Déconnecte l'utilisateur et détruit sa session. */
function deconnecter_utilisateur(): void
{
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', [
            'expires'  => time() - 42000,
            'path'     => $p['path'],
            'domain'   => $p['domain'],
            'secure'   => $p['secure'],
            'httponly' => $p['httponly'],
            'samesite' => 'Lax',
        ]);
    }
    if (session_status() === PHP_SESSION_ACTIVE) {
        session_destroy();
    }
}

/** Jeton anti-CSRF : empêche un autre site de soumettre un formulaire à ta place. */
function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

/** Champ caché à mettre dans chaque formulaire POST. */
function csrf_champ(): string
{
    return '<input type="hidden" name="csrf" value="' . h(csrf_token()) . '">';
}

/** Vérifie le jeton reçu avec le formulaire. */
function csrf_valide(): bool
{
    return isset($_POST['csrf'], $_SESSION['csrf'])
        && is_string($_POST['csrf'])
        && hash_equals($_SESSION['csrf'], $_POST['csrf']);
}
