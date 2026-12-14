<?php
require_once __DIR__ . '/auth.php';
$navUtilisateur = utilisateur_connecte();
?>
<link rel="stylesheet" href="/style/style.css">
<nav class="navbar">
    <ul>
        <li>
            <a href="/pages/index.php">Accueil</a>
        </li>
        <li>
            <a href="/pages/projects.php">Projets</a>
        </li>
        <li>
            <a href="/pages/contact.php">Contact</a>
        </li>
    </ul>

    <div class="navbar-compte">
        <?php if ($navUtilisateur): ?>
            <span class="navbar-bonjour">Bonjour <strong><?= h($navUtilisateur['username']) ?></strong></span>
            <form method="post" action="/pages/deconnexion.php" class="navbar-form">
                <?= csrf_champ() ?>
                <button type="submit" class="lien-bouton">Se déconnecter</button>
            </form>
        <?php else: ?>
            <a href="/pages/connexion.php">Connexion</a>
            <a href="/pages/inscription.php">Inscription</a>
        <?php endif; ?>
    </div>
</nav>
