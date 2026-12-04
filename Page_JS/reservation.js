
/* ==========================================
   RÉSERVATION - BELLA VITA
   ========================================== */

// Je récupère les éléments de la page
const formulaire = document.getElementById("formulaire");
const confirmation = document.getElementById("confirmation");
const carteFormulaire = document.querySelector(".formulaire-reservation");
const colonneInformations = document.querySelector(".colonne-informations");
const boutonModifier = document.getElementById("modifier-reservation");

// Je récupère les champs de date et d'heure
const champDate = document.getElementById("date");
const texteDate = document.getElementById("texte-date");
const champHeure = document.getElementById("heure");


// ==========================================
// 1. BLOQUER LES DATES PASSÉES
// ==========================================

// Je récupère la date d'aujourd'hui
const aujourdHui = new Date();

// Je prépare la date au format AAAA-MM-JJ
const annee = aujourdHui.getFullYear();
const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
const jour = String(aujourdHui.getDate()).padStart(2, "0");

const dateMinimum = `${annee}-${mois}-${jour}`;

// Je bloque les dates avant aujourd'hui
champDate.min = dateMinimum;


// ==========================================
// 2. PRÉPARER LES HEURES
// ==========================================

// Je vide le menu des heures
function viderHeures() {
    champHeure.innerHTML = '<option value="">Choisir une heure</option>';
}

// Au début, aucune heure n'est disponible
viderHeures();


// ==========================================
// 3. VÉRIFIER LA DATE ET LES HORAIRES
// ==========================================

// Quand le client choisit une date
champDate.addEventListener("change", function () {

    console.log("Date sélectionnée :", champDate.value);

    // Je vide les anciennes heures
    viderHeures();

    // Si aucune date n'est choisie
    if (!champDate.value) {
        texteDate.textContent = "Choisir une date";
        texteDate.style.color = "#777";
        return;
    }

    // Je récupère la date sélectionnée
    const [annee, mois, jour] = champDate.value.split("-");

    // Je crée la date pour connaître le jour
    const dateChoisie = new Date(
        Number(annee),
        Number(mois) - 1,
        Number(jour)
    );

    // Je vérifie si la date est passée
    if (champDate.value < dateMinimum) {
        alert("Veuillez choisir une date à partir d'aujourd'hui.");

        champDate.value = "";
        texteDate.textContent = "Choisir une date";
        texteDate.style.color = "#777";
        return;
    }

    // Je bloque les réservations le lundi
    if (dateChoisie.getDay() === 1) {
        alert("Le restaurant est fermé le lundi. Veuillez choisir une autre date.");

        champDate.value = "";
        texteDate.textContent = "Choisir une date";
        texteDate.style.color = "#777";
        return;
    }

    // Je prépare les heures disponibles
    let heuresDisponibles = [];

    // Du mardi au vendredi
    if (dateChoisie.getDay() >= 2 && dateChoisie.getDay() <= 5) {
        heuresDisponibles = [
            "11:30", "12:00", "12:30", "13:00",
            "18:30", "19:00", "19:30", "20:00",
            "20:30", "21:00", "21:30", "22:00"
        ];
    }

    // Le samedi et le dimanche
    if (dateChoisie.getDay() === 0 || dateChoisie.getDay() === 6) {
        heuresDisponibles = [
            "12:00", "12:30", "13:00", "13:30",
            "14:00", "14:30", "15:00", "15:30",
            "16:00", "16:30", "17:00", "17:30",
            "18:00", "18:30", "19:00", "19:30",
            "20:00", "20:30", "21:00", "21:30",
            "22:00"
        ];
    }

    // J'ajoute les heures dans le menu
    heuresDisponibles.forEach(function (heure) {

        console.log("Nombre d'heures disponibles :", champHeure.options.length);

        const option = document.createElement("option");

        option.value = heure;
        option.textContent = heure.replace(":", "h");

        champHeure.appendChild(option);
    });

    // J'affiche la date choisie
    texteDate.textContent = `${jour}.${mois}.${annee}`;
    texteDate.style.color = "#263b31";
});


// ==========================================
// 4. CONFIRMER LA RÉSERVATION
// ==========================================

formulaire.addEventListener("submit", function (evenement) {

    // J'empêche l'envoi du formulaire
    evenement.preventDefault();

    // Je vérifie que la date et l'heure sont valides
    if (!champDate.value || !champHeure.value ||
        champDate.value < dateMinimum) {
        alert("Veuillez choisir une date et une heure valides.");
        return;
    }

    // Je récupère les informations du client
    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = champDate.value;
    const heure = champHeure.value;
    const personnes = document.getElementById("personnes").value;

    // Je formate la date
    const [annee, mois, jour] = date.split("-");
    const dateFormatee = `${jour}.${mois}.${annee}`;

    // Je remplis le récapitulatif
    document.getElementById("message-confirmation").textContent =
        `Merci ${nom}, à très bientôt !`;

    document.getElementById("recap-date").textContent = dateFormatee;
    document.getElementById("recap-heure").textContent = heure.replace(":", "h");
    document.getElementById("recap-personnes").textContent =
        `${personnes} personne(s)`;
    document.getElementById("recap-nom").textContent = nom;
    document.getElementById("recap-email").textContent = email;

    // Je cache le formulaire et les informations
    carteFormulaire.hidden = true;
    colonneInformations.hidden = true;

    // J'affiche la confirmation
    confirmation.hidden = false;

    // Je remonte vers la confirmation
    confirmation.scrollIntoView({ behavior: "smooth" });
});


// ==========================================
// 5. MODIFIER LA RÉSERVATION
// ==========================================

boutonModifier.addEventListener("click", function () {

    // Je cache la confirmation
    confirmation.hidden = true;

    // Je montre le formulaire et les informations
    carteFormulaire.hidden = false;
    colonneInformations.hidden = false;

    // Je remonte vers le formulaire
    carteFormulaire.scrollIntoView({ behavior: "smooth" });
});
