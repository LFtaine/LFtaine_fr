<?php
require_once __DIR__ . '/../util/auth.php';
require_once __DIR__ . '/../util/db.php';

if (utilisateur_connecte()) {
    rediriger('/pages/index.php');
}

// Hash sans signification, utilisé quand le pseudo n'existe pas, pour que la réponse
// prenne le même temps (on ne révèle pas quels pseudos existent).
const HASH_FACTICE = '$2y$10$scqUu6mb6yZbSLixCEwHYuQaXYCR8EiB3VAXEg7R1S0geZlA1.eO6';

$erreur = '';
$pseudo = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $pseudo = trim((string) ($_POST['pseudo'] ?? ''));
    $motDePasse = (string) ($_POST['mot_de_passe'] ?? '');

    if (!csrf_valide()) {
        $erreur = 'Le formulaire a expiré. Réessaie.';
    } else {
        try {
            $requete = db()->prepare('SELECT id, username, password FROM users WHERE username = :pseudo');
            $requete->execute([':pseudo' => $pseudo]);
            $utilisateur = $requete->fetch();

            $hash = $utilisateur['password'] ?? HASH_FACTICE;
            $motDePasseOk = password_verify($motDePasse, $hash);

            if ($utilisateur && $motDePasseOk) {
                if (password_needs_rehash($hash, PASSWORD_DEFAULT)) {
                    $maj = db()->prepare('UPDATE users SET password = :hash WHERE id = :id');
                    $maj->execute([':hash' => password_hash($motDePasse, PASSWORD_DEFAULT), ':id' => $utilisateur['id']]);
                }
                connecter_utilisateur((int) $utilisateur['id'], $utilisateur['username']);
                rediriger('/pages/index.php');
            }

            usleep(300000); // petite pause pour ralentir les essais en rafale
            $erreur = 'Pseudo ou mot de passe incorrect.';
        } catch (Throwable $e) {
            error_log('connexion.php : ' . $e->getMessage());
            $erreur = 'Une erreur technique est survenue. Réessaie dans un instant.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Connexion</title>
</head>
<body>
  <?php include_once __DIR__ . '/../util/navbar.php'; ?>

  <h1>Connexion</h1>

  <form method="post" action="/pages/connexion.php" class="carte-form">
    <?php if ($erreur !== ''): ?>
      <p class="message-erreur" role="alert"><?= h($erreur) ?></p>
    <?php endif; ?>

    <?= csrf_champ() ?>

    <label>Pseudo
      <input type="text" name="pseudo" value="<?= h($pseudo) ?>" maxlength="50"
             autocomplete="username" required autofocus>
    </label>

    <label>Mot de passe
      <input type="password" name="mot_de_passe" autocomplete="current-password" required>
    </label>

    <button type="submit">Se connecter</button>
    <p class="aide">Pas encore de compte ? <a href="/pages/inscription.php">Inscris-toi</a>.</p>
  </form>
</body>
</html>
