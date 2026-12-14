<?php require_once __DIR__ . '/../util/auth.php'; ?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mes projets</title>
</head>
<body>
  <?php include_once __DIR__ . '/../util/navbar.php'; ?>

  <h1>Mini-jeux<span>.</span></h1>
  <div class="tabs" role="tablist" aria-label="Choix du jeu">
    <button role="tab" data-game="snake" aria-selected="true">Snake</button>
    <button role="tab" data-game="chomper" aria-selected="false">Chomper</button>
    <button role="tab" data-game="flap" aria-selected="false">Flap</button>
  </div>
  <div id="hud" aria-live="polite"></div>
  <canvas id="c" aria-label="Zone de jeu"></canvas>
  <p id="help"></p>

  <a href="/pages/index.php">Retour</a>
  <script src="/js/games.js" defer></script>
</body>
</html>