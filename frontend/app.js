const API = "http://127.0.0.1:8000/api/livres";
const HEADERS = { "Accept": "application/json", "Content-Type": "application/json" };
let livres = [];

const $ = (id) => document.getElementById(id);

function esc(texte) {
  const d = document.createElement("div");
  d.textContent = texte;
  return d.innerHTML;
}

function alerte(message, type = "success") {
  $("alerte").innerHTML = `<div class="alert alert-${type} alert-dismissible fade show">
    ${message}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}

function afficher() {
  if (livres.length === 0) {
    $("corps").innerHTML = '<tr><td colspan="6" class="text-center text-muted">Aucun livre</td></tr>';
    return;
  }
  $("corps").innerHTML = livres.map((l) => `<tr>
    <td>${l.id}</td><td>${esc(l.titre)}</td><td>${esc(l.auteur)}</td>
    <td>${Number(l.prix).toFixed(2)}</td><td>${l.quantite}</td>
    <td>
      <button class="btn btn-sm btn-warning me-1" onclick="modifier(${l.id})">Modifier</button>
      <button class="btn btn-sm btn-danger" onclick="supprimer(${l.id})">Supprimer</button>
    </td></tr>`).join("");
}

async function charger() {
  try {
    const res = await fetch(API, { headers: HEADERS });
    const json = await res.json();
    livres = json.data;
    afficher();
  } catch (e) {
    alerte("Impossible de joindre l'API. Le serveur Laravel est-il lancé ?", "danger");
  }
}

function reinitialiser() {
  $("form-livre").reset();
  $("livre-id").value = "";
  $("form-titre").textContent = "Ajouter un livre";
  $("btn-valider").textContent = "Ajouter";
  $("btn-annuler").classList.add("d-none");
}

function modifier(id) {
  const l = livres.find((x) => x.id === id);
  $("livre-id").value = l.id;
  $("titre").value = l.titre;
  $("auteur").value = l.auteur;
  $("prix").value = l.prix;
  $("quantite").value = l.quantite;
  $("form-titre").textContent = "Modifier le livre n° " + l.id;
  $("btn-valider").textContent = "Enregistrer";
  $("btn-annuler").classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function supprimer(id) {
  const l = livres.find((x) => x.id === id);
  if (!confirm(`Supprimer le livre « ${l.titre} » ?`)) return;
  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE", headers: HEADERS });
    if (res.status === 204) {
      alerte("Livre supprimé avec succès.");
      await charger();
    } else {
      const json = await res.json();
      alerte(json.message || "Erreur inattendue.", "danger");
    }
  } catch (e) {
    alerte("Impossible de joindre l'API.", "danger");
  }
}

$("form-livre").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = $("livre-id").value;
  const corps = {
    titre: $("titre").value.trim(),
    auteur: $("auteur").value.trim(),
    prix: $("prix").value,
    quantite: $("quantite").value,
  };
  try {
    const res = await fetch(id ? `${API}/${id}` : API, {
      method: id ? "PUT" : "POST",
      headers: HEADERS,
      body: JSON.stringify(corps),
    });
    const json = await res.json();
    if (res.ok) {
      alerte(id ? "Livre modifié avec succès." : "Livre ajouté avec succès.");
      reinitialiser();
      await charger();
    } else if (res.status === 422) {
      alerte(Object.values(json.errors).flat().join("<br>"), "danger");
    } else {
      alerte(json.message || "Erreur inattendue.", "danger");
    }
  } catch (err) {
    alerte("Impossible de joindre l'API.", "danger");
  }
});

$("btn-annuler").addEventListener("click", reinitialiser);
charger();