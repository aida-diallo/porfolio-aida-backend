# Portfolio Aida Diallo — Backend

API Express + PostgreSQL (Sequelize) pour le portfolio.

## Démarrage

```bash
npm install
cp .env.example .env
npm start
```

Les variables nécessaires sont listées dans `.env.example`. Le fichier `.env` est **gitignore** : il ne doit jamais être commité.

## Mot de passe admin

Le mot de passe n'est pas stocké en clair : seul son hash bcrypt est conservé dans `ADMIN_PASSWORD_HASH`. Il est donc **impossible de récupérer** un mot de passe oublié ; il faut en générer un nouveau.

```bash
npm run hash:admin
# ou, avec un mot de passe choisi :
node scripts/generate-admin-hash.js "mon nouveau mot de passe"
```

La commande affiche le mot de passe (si généré) et la valeur `ADMIN_PASSWORD_HASH=...` à copier.

### Production (Render)

1. Ouvrir le service backend sur https://dashboard.render.com.
2. Onglet **Environment**.
3. Modifier la variable `ADMIN_PASSWORD_HASH` avec le hash généré.
4. **Save Changes** : Render redémarre automatiquement le service.
5. Tester `POST https://<ton-service>.onrender.com/api/auth/login` avec `{"password": "..."}`. Une réponse `200 {"token": "..."}` confirme que le mot de passe est actif.

Si le champ est vide en production, l'API répond `500 Mot de passe admin non configuré`.

### Dépannage : « Mot de passe incorrect » après déploiement

- Dans Render, la **clé** est `ADMIN_PASSWORD_HASH` et la **valeur** contient **uniquement** le hash, sans le préfixe `ADMIN_PASSWORD_HASH=` et sans guillemets. Le serveur tolère désormais ces erreurs de copie, mais la valeur propre est préférable.
- Après **Save Changes**, faire un **Manual Deploy → Clear build cache & deploy** (ou redémarrer le service) : Render ne recharge pas toujours les variables sur un simple push.
- Vérifier dans les logs Render la ligne `ADMIN_PASSWORD_HASH chargé (xxxx…, 60 caractères)`. La chaîne affichée doit commencer par `QP7SJ3ai` pour le mot de passe généré ci-dessus. Si elle est différente, la variable Render n'est pas la bonne.
- Le service concerné est bien `porfolio-aida-backend` (c'est celui utilisé par le frontend Vercel).

## Sécurité

La route utilitaire `POST /api/auth/hash` est exposée publiquement. Elle ne révèle pas le mot de passe admin, mais elle permet à n'importe qui de générer des hashes bcrypt ; envisagez de la supprimer ou de la protéger par le middleware `auth` en production.
