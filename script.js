/* =====================================================================
   WEDDING INVITATION — SCRIPT.JS
   ---------------------------------------------------------------------
   Ce fichier gère uniquement le COMPORTEMENT (interactions).
   Les textes se modifient directement dans index.html.
   Les couleurs / polices se modifient dans style.css.

   La seule chose à configurer ici est l'objet CONFIG ci-dessous.
   ===================================================================== */

const CONFIG = {
  // Lien Google Maps du lieu de réception.
  // Comment l'obtenir : ouvre Google Maps > cherche le lieu >
  // clique sur "Partager" > "Copier le lien" > colle-le ici.
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Salle+des+Fetes+Le+Zenith+Oran",

  // Musique jouée automatiquement dès l'ouverture de l'enveloppe.
  autoplayMusicOnOpen: true,
};


/* ---------------------------------------------------------------------
   RÉFÉRENCES DOM
   --------------------------------------------------------------------- */
const welcomeScreen = document.getElementById("welcome-screen");
const envelope = document.getElementById("envelope");
const invitation = document.getElementById("invitation");
const musicToggle = document.getElementById("music-toggle");
const bgMusic = document.getElementById("bg-music");
const gpsButton = document.getElementById("gps-button");


/* ---------------------------------------------------------------------
   INITIALISATION
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("welcome-active");
  setupGpsLink();
  setupEnvelope();
  setupMusicToggle();
  setupScrollReveal();
});


/* ---------------------------------------------------------------------
   LIEN GOOGLE MAPS
   --------------------------------------------------------------------- */
function setupGpsLink() {
  if (gpsButton) {
    gpsButton.href = CONFIG.googleMapsUrl;
  }
}


/* ---------------------------------------------------------------------
   OUVERTURE DE L'ENVELOPPE
   ---------------------------------------------------------------------
   1. Au clic : la classe "is-open" déclenche l'animation CSS
      (le rabat se soulève, le cachet disparaît, la lettre sort).
   2. Après un court délai, l'écran Welcome s'efface en fondu
      et l'invitation devient visible.
   3. La musique démarre, déclenchée par le clic (geste utilisateur),
      pour respecter les politiques d'autoplay des navigateurs.
   --------------------------------------------------------------------- */
function setupEnvelope() {
  if (!envelope) return;

  envelope.addEventListener("click", openEnvelope, { once: true });
}

function openEnvelope() {
  envelope.classList.add("is-open");

  if (CONFIG.autoplayMusicOnOpen) {
    playMusic();
  }

  // On laisse le temps à l'animation de l'enveloppe de se jouer
  // avant de faire apparaître l'invitation.
  window.setTimeout(() => {
    welcomeScreen.classList.add("is-closing");
    document.body.classList.remove("welcome-active");
    musicToggle.classList.remove("is-hidden");
  }, 1000);

  // On retire complètement l'écran Welcome du flux après le fondu,
  // pour ne pas gêner le scroll ou le focus clavier.
  window.setTimeout(() => {
    welcomeScreen.style.display = "none";
  }, 2200);
}


/* ---------------------------------------------------------------------
   MUSIQUE
   --------------------------------------------------------------------- */
function playMusic() {
  if (!bgMusic) return;

  bgMusic.volume = 0.7;
  const playPromise = bgMusic.play();

  // Certains navigateurs renvoient une Promise qui peut être rejetée
  // (fichier manquant, format non supporté, etc.) : on l'ignore
  // silencieusement pour ne pas bloquer l'ouverture de l'invitation.
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      musicToggle.classList.add("is-muted");
    });
  }
}

function setupMusicToggle() {
  if (!musicToggle || !bgMusic) return;

  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
      musicToggle.classList.remove("is-muted");
    } else {
      bgMusic.pause();
      musicToggle.classList.add("is-muted");
    }
  });
}


/* ---------------------------------------------------------------------
   ANIMATIONS AU SCROLL
   ---------------------------------------------------------------------
   Chaque élément portant la classe "reveal-item" apparaît en fondu
   dès qu'il entre dans la zone visible de l'écran.
   --------------------------------------------------------------------- */
function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal-item");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Léger décalage entre chaque élément d'une même section
          // pour un effet d'apparition plus élégant.
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, index * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}
