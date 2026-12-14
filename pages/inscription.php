<?php
require_once __DIR__ . '/../util/auth.php';
require_once __DIR__ . '/../util/db.php';

if (utilisateur_connecte()) {
    rediriger('/pages/index.php');
}

$erreurs = [];
$pseudo = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $pseudo = trim((string) ($_POST['pseudo'] ?? ''));
    $motDePasse = (string) ($_POST['mot_de_passe'] ?? '');
    $confirmation = (string) ($_POST['confirmation'] ?? '');

    if (!csrf_valide()) {
        $erreurs[] = 'Le formulaire a expiré. Réessaie.';
    } else {
        if (!preg_match('/^[A-Za-z0-9_-]{3,30}$/', $pseudo)) {
            $erreurs[] = 'Le pseudo doit faire 3 à 30 caractères : lettres, chiffres, tiret ou tiret bas.';
        }
        if (strlen($motDePasse) < 8) {
            $erreurs[] = 'Le mot de passe doit faire au moins 8 caractères.';
        } elseif (strlen($motDePasse) > 72) {
            $erreurs[] = 'Le mot de passe ne peut pas dépasser 72 caractères.';
        }
        if ($motDePasse !== $confirmation) {
            $erreurs[] = 'Les deux mots de passe ne sont pas identiques.';
        }

        if (!$erreurs) {
            try {
                $requete = db()->prepare('INSERT INTO users (username, password) VALUES (:pseudo, :hash)');
                $requete->execute([
                    ':pseudo' => $pseudo,
                    ':hash'   => password_hash($motDePasse, PASSWORD_DEFAULT),
                ]);
                connecter_utilisateur((int) db()->lastInsertId(), $pseudo);
                rediriger('/pages/index.php');
            } catch (PDOException $e) {
                if ($e->getCode() === '23000') { // contrainte d'unicité : le pseudo existe déjà
                    $erreurs[] = 'Ce pseudo est déjà pris.';
                } else {
                    error_log('inscription.php : ' . $e->getMessage());
                    $erreurs[] = 'Une erreur technique est survenue. Réessaie dans un instant.';
                }
            } catch (Throwable $e) {
                error_log('inscription.php : ' . $e->getMessage());
                $erreurs[] = 'Une erreur technique est survenue. Réessaie dans un instant.';
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Inscription</title>
</head>
<body>
  <?php include_once __DIR__ . '/../util/navbar.php'; ?>

  <h1>Inscription</h1>

  <form method="post" action="/pages/inscription.php" class="carte-form">
    <?php if ($erreurs): ?>
      <div class="message-erreur" role="alert">
        <?php foreach ($erreurs as $erreur): ?>
          <p><?= h($erreur) ?></p>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>

    <?= csrf_champ() ?>

    <label>Pseudo
      <input type="text" name="pseudo" value="<?= h($pseudo) ?>" maxlength="30"
             pattern="[A-Za-z0-9_\-]{3,30}" autocomplete="username" required autofocus>
    </label>

    <label>Mot de passe (8 caractères minimum)
      <input type="password" name="mot_de_passe" minlength="8" maxlength="72"
             autocomplete="new-password" required>
    </label>

    <label>Confirmer le mot de passe
      <input type="password" name="confirmation" minlength="8" maxlength="72"
             autocomplete="new-password" required>
    </label>

    <button type="submit">Créer mon compte</button>
    <p class="aide">Déjà un compte ? <a href="/pages/connexion.php">Connecte-toi</a>.</p>
  </form>
</body>
</html>
