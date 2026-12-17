#!/usr/bin/env node
/**
 * Génère un hash bcrypt pour le mot de passe admin.
 *
 * Usage :
 *   node scripts/generate-admin-hash.js                 -> mot de passe aléatoire + hash
 *   node scripts/generate-admin-hash.js "mon mot de passe" -> hash du mot de passe fourni
 *   npm run hash:admin
 *
 * Le hash obtenu doit être copié dans la variable d'environnement
 * ADMIN_PASSWORD_HASH (fichier .env local et/ou tableau de bord Render).
 * Le mot de passe en clair n'est jamais stocké dans le dépôt.
 */
const crypto = require("crypto");
const bcrypt = require("bcryptjs");

const provided = process.argv.slice(2).join(" ").trim();
const password = provided || `Aida!${crypto.randomBytes(15).toString("base64url")}`;
const hash = bcrypt.hashSync(password, 12);

console.log("Mot de passe :", password);
console.log("ADMIN_PASSWORD_HASH=" + hash);
console.log("\nCopiez cette valeur dans ADMIN_PASSWORD_HASH (Render > Environment), puis redémarrez le service.");
