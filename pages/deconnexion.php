<?php
require_once __DIR__ . '/../util/auth.php';

// La déconnexion se fait uniquement par un formulaire (POST) avec le jeton anti-CSRF :
// un lien ou une image sur un autre site ne peut pas te déconnecter à ton insu.
if ($_SERVER['REQUEST_METHOD'] === 'POST' && csrf_valide()) {
    deconnecter_utilisateur();
}

rediriger('/pages/index.php');
