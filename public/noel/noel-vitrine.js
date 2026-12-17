/* =====================================================================
   NOËL 2026 — LA VITRINE DES DEUX AFFICHES, QUI NAÎT D'UN TALON
   (Eddy, 17/12 : « the hook that's in top of the chatbot, needs to grow
   bigger and smaller […] the bigger version to literally be the images
   of the offers, one by one » ; puis « now applicable to all the
   websites », avec les deux affiches de la campagne ; puis « yes add the
   hook to blagnac and the blogs too »).

   · LE TALON : au-dessus du bouton de l'assistant (ou de ce qui tient le
     coin), le bloc du prix de l'affiche elle-même (« 6 MOIS 149 € 250 € —
     101 € économisés »), découpé net, qui passe de six à trois mois et
     respire.
   · LA VITRINE : le talon grandit en affiche entière (le même coin, la
     même ancre), l'offre de six mois puis celle de trois, puis il
     redevient talon. Jamais pendant que l'assistant est ouvert : il se
     ferme, PUIS le talon grandit.
   · Sur l'affiche, rien ne se pose (elle dit tout) : un zoom à peine
     sensible, la feuille d'or qui passe, un éclat sur le prix quand
     l'offre change, la lueur qui respire ; sur ordinateur, la carte
     s'incline sous le pointeur. Survol ou focus : elle attend. La
     croix : plus de vitrine pour la visite. Mouvement réduit : fondus.

   v2 (17/12, soir) :
   · la suite des affiches ne dépend plus de l'ancre : le crochet que la
     vitrine efface (la roue de Minimes, le gant d'États-Unis) la faisait
     se refermer après la première affiche, et l'offre de trois mois ne se
     montrait jamais ; elle ne s'arrête plus que si quelque chose s'ouvre
     par-dessus (assistant, menu, fenêtre) ou si la page passe derrière ;
   · plusieurs ancres possibles : la plus haute qui se voit, mesurée à sa
     place de repos (un élément fixe qui glisse ne fait pas sauter le talon) ;
   · un coin quand aucune ancre ne se voit (coin), des menus qui cachent
     tout sans relancer la vitrine (cache) ;
   · l'habillage du site (classe), un mot sur le talon et la vitrine
     (etiquette : « Annonce » sur un média), une souche à droite du talon
     dont le texte tourne quand l'offre change (souche : le vol de Blagnac).

   Réglage par site (avant ce script) :
     window.NOEL_VITRINE = { fin, source, images, ancre, chat, talon, efface, muet,
                             coin, bord, sol, cache, classe, etiquette, souche, soucheTitre }
       fin    : NOEL_FIN du site (rien après l'heure)
       source : utm_source du site
       images : dossier des affiches (noel-6-mois-720.webp, -1080.webp…)
       ancre  : sélecteur(s) au-dessus desquels tout se pose (l'assistant, le gant…) ;
                s'il y en a plusieurs, le plus haut qui se voit
       chat   : sélecteur vrai quand l'assistant est OUVERT (à sa fermeture, la vitrine se relance)
       talon  : false si l'ancre est déjà un crochet (le gant d'États-Unis)
       efface : l'ancre (ou son parent) à effacer pendant que la vitrine est ouverte
       muet   : fonction, vraie si le son du site est coupé
       coin   : sans ancre visible, le talon se pose au coin au lieu de disparaître
       bord   : marge au bord de l'écran, en px, ou fonction qui la rend (8 ; au coin : 16 au moins)
       sol    : hauteur au-dessus du bas de l'écran, au coin, en px (20)
       cache  : sélecteur vrai quand un menu couvre l'écran (talon caché, vitrine fermée, sans relance)
       classe : classe du site, posée sur le talon et la vitrine (l'habillage vit dans la feuille du site)
       etiquette : mot posé sur le talon et dans la vitrine (« Annonce »)
       souche : un texte par offre, dans une souche à droite du talon, qui tourne quand l'offre change
       soucheTitre : le petit titre de la souche (« Vol »)
   ===================================================================== */
(function () {
  var C = window.NOEL_VITRINE;
  if (!C || !C.fin || !(Date.now() < Date.parse(C.fin))) return;
  if (document.querySelector(".nv")) return;
  try { if (sessionStorage.getItem("noel-vitrine-off")) return; } catch (e) { /* rien */ }
  /* la feuille d'abord : chargée à part, elle peut arriver après ce script ; sans elle, le talon et
     les deux affiches s'afficheraient en vrac au bas de la page le temps qu'elle arrive */
  var lance = false, essais = 0;
  var pret = function () { return getComputedStyle(document.documentElement).getPropertyValue("--nv-pret").trim() === "1"; };
  var attendre = function () {
    if (lance) return;
    if (pret()) { lance = true; demarrer(); } else if (++essais < 60) setTimeout(attendre, 200);
  };
  attendre();

  function demarrer() {
    if (document.querySelector(".nv")) return;
    var reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var DUREE = 4300, PREMIER = C.premier || 6500, ENTRE = 20000, MAX = 4, SOL = C.sol || 20;
    /* la marge au bord de l'écran : un nombre, ou une fonction quand le site change de marge selon la largeur */
    var bord = function () { var b = typeof C.bord === "function" ? C.bord() : C.bord; return +b || 8; };
    var OFFRES = [
      { cle: "noel-6", img: C.images + "noel-6-mois", lu: "6 mois à 149 € au lieu de 250 €",
        alt: "Cette année, Noël monte sur le ring. 6 mois 149 € au lieu de 250 €, 101 € économisés, badge et frais d’inscription inclus, 3x sans frais via PayPal ou carte." },
      { cle: "noel-3", img: C.images + "noel-3-mois", lu: "3 mois à 99 € au lieu de 150 €",
        alt: "Cette année, Noël monte sur le ring. 3 mois 99 € au lieu de 150 €, 51 € économisés, badge et frais d’inscription inclus, 3x sans frais via PayPal ou carte." }
    ];
    var lien = function (contenu) {
      return "https://boutique.boxingcenter.fr/offre-noel?utm_source=" + encodeURIComponent(C.source) + "&utm_medium=vitrine&utm_campaign=noel-2026&utm_content=" + contenu;
    };
    var jours = function () {
      var p = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).split("/");
      var n = Math.round((Date.UTC(2026, 11, 31) - Date.UTC(+p[2], +p[1] - 1, +p[0])) / 864e5);
      return n <= 0 ? "dernier jour" : "J-" + n;
    };
    var texte = function (s) { var d = document.createElement("span"); d.textContent = String(s); return d.innerHTML; };
    var muet = function () { try { return C.muet ? !!C.muet() : false; } catch (e) { return false; } };
    var chatOuvert = function () { return !!(C.chat && document.querySelector(C.chat)); };
    var couvert = function () { return !!(C.cache && document.querySelector(C.cache)); };
    var classe = C.classe ? " " + C.classe : "";
    var mot = C.etiquette ? texte(C.etiquette) : "";

    /* ---------------- le talon ---------------- */
    var t = null, souche = null;
    if (C.talon !== false) {
      t = document.createElement("button");
      t.type = "button";
      t.className = "nv-talon" + classe + (C.souche ? " nv-talon--souche" : "");
      t.setAttribute("data-noel-seul", "");
      t.setAttribute("aria-label", (C.etiquette ? C.etiquette + " : voir" : "Voir") + " les offres de Noël, 6 mois à 149 €, 3 mois à 99 €");
      t.innerHTML = '<span class="nv-talon__affiche">' + OFFRES.map(function (o, i) {
        return '<span class="nv-talon__v' + (i === 0 ? " is-la" : "") + '"><img src="' + o.img + '-720.webp" width="1080" height="1350" alt="" decoding="async" fetchpriority="low"></span>';
      }).join("") + '<span class="nv-talon__reflet" aria-hidden="true"></span></span>' +
        (C.souche ? '<span class="nv-talon__souche" aria-hidden="true">' + (C.soucheTitre ? "<small>" + texte(C.soucheTitre) + "</small>" : "") + "<b>" + texte(C.souche[0]) + "</b></span>" : "") +
        (mot ? '<span class="nv-k nv-talon__k" aria-hidden="true">' + mot + "</span>" : "");
      document.body.appendChild(t);
      souche = t.querySelector(".nv-talon__souche b");
    }

    /* ---------------- la vitrine ---------------- */
    var v = document.createElement("aside");
    v.className = "nv" + classe;
    v.setAttribute("aria-label", (C.etiquette ? C.etiquette + " : offres" : "Offres") + " de Noël");
    v.setAttribute("data-noel-seul", "");
    v.setAttribute("data-lenis-prevent", "");
    v.innerHTML = '<div class="nv__tete"><span class="nv__barre" aria-hidden="true">' + OFFRES.map(function () { return "<i><b></b></i>"; }).join("") +
      '</span><span class="nv__j" aria-hidden="true">' + jours() + '</span>' + (mot ? '<span class="nv-k nv__k" aria-hidden="true">' + mot + "</span>" : "") + '</div>' +
      '<button class="nv__x" type="button" aria-label="Fermer la vitrine des offres de Noël"><span aria-hidden="true">✕</span></button>' +
      OFFRES.map(function (o, i) {
        return '<a class="nv__o' + (i === 0 ? " is-la" : "") + '" href="' + lien("vitrine-" + o.cle) + '" target="_blank" rel="noopener"' + (i === 0 ? "" : ' tabindex="-1" aria-hidden="true"') + '>' +
          '<span class="nv__img"><img src="' + o.img + '-720.webp" srcset="' + o.img + '-720.webp 720w, ' + o.img + '-1080.webp 1080w" sizes="(max-width: 600px) 68vw, 330px" width="1080" height="1350" alt="' + o.alt + '" decoding="async" loading="lazy"></span>' +
          '<span class="nv__lueur" aria-hidden="true"></span></a>';
      }).join("");
    v.style.setProperty("--nv-duree", DUREE + "ms");
    document.body.appendChild(v);

    var offres = [].slice.call(v.querySelectorAll(".nv__o"));
    var traits = [].slice.call(v.querySelectorAll(".nv__barre i"));
    var ouverte = false, eteinte = false, fois = 0, i = 0, pas = 0, attente = 0, debut = 0, reste = DUREE, survol = false;

    /* ---------------- où se poser ---------------- */
    /* la boîte d'un élément fixe à sa place de repos : s'il glisse (transform), le talon ne saute pas avec lui */
    var boite = function (a) {
      if (getComputedStyle(a).position === "fixed") return { left: a.offsetLeft, top: a.offsetTop, right: a.offsetLeft + a.offsetWidth, bottom: a.offsetTop + a.offsetHeight };
      return a.getBoundingClientRect();
    };
    var vu = function (a) {
      if (!a.getClientRects().length) return false;
      if (a.closest(".nv-ancre--grandit")) return true;   /* c'est la vitrine qui l'a effacé */
      var cs = getComputedStyle(a);
      if (+cs.opacity <= .5 || cs.visibility === "hidden") return false;
      var r = a.getBoundingClientRect();
      return r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight;
    };
    /* l'ancre retenue : celle qui se voit et qui monte le plus haut (le talon ne se pose jamais sur une barre du site) */
    var ancre = function () {
      var m = null;
      if (C.ancre) [].forEach.call(document.querySelectorAll(C.ancre), function (a) {
        if (!vu(a)) return;
        var b = boite(a);
        if (!m || b.top < m.r.top) m = { el: a, r: b };
      });
      return m;
    };
    var poser = function (gauche, cote, bas) {
      [t, v].forEach(function (e) {
        if (!e) return;
        e.classList.toggle("nv--gauche", gauche);
        if (gauche) { e.style.left = cote + "px"; e.style.right = "auto"; } else { e.style.right = cote + "px"; e.style.left = "auto"; }
        e.style.bottom = bas;
      });
      v.style.setProperty("--nv-bas", bas);
    };
    /* le talon et la vitrine se posent au-dessus de l'ancre (même bord), recalculé à chaque taille */
    var placer = function () {
      var a = ancre();
      if (a) {
        /* l'ancre peut vivre à gauche (le gant d'États-Unis au téléphone) : la vitrine s'accroche alors par la gauche */
        /* la largeur sans la barre de défilement (Windows : 15 à 17 px) : « right » se compte depuis là, pas depuis le bord de la fenêtre */
        var L = document.documentElement.clientWidth || innerWidth;
        var r = a.r, gauche = (r.left + r.right) / 2 < L / 2;
        poser(gauche, Math.max(bord(), Math.round(gauche ? r.left : L - r.right)), (Math.max(8, Math.round(innerHeight - r.top)) + 12) + "px");
        return true;
      }
      if (C.coin) { poser(false, Math.max(bord(), 16), "calc(" + SOL + "px + env(safe-area-inset-bottom, 0px))"); return true; }
      return false;
    };
    var talonVisible = function () { return t ? (!t.classList.contains("nv-talon--cache") && t.classList.contains("is-in")) : !!ancre(); };
    /* ce qui interdit d'ouvrir, et d'aller jusqu'au bout : un assistant, un menu, une fenêtre, une page passée derrière */
    var gene = function () {
      return eteinte || document.hidden || chatOuvert() || couvert() || !!document.querySelector("dialog[open]")
        || document.documentElement.classList.contains("is-menu-open");
    };
    var libre = function () { return !gene() && talonVisible(); };

    var montrer = function (k) {
      offres.forEach(function (o, n) {
        var oui = n === k;
        o.classList.toggle("is-la", oui);
        o.classList.remove("joue");
        if (oui) { o.removeAttribute("aria-hidden"); o.removeAttribute("tabindex"); } else { o.setAttribute("aria-hidden", "true"); o.tabIndex = -1; }
      });
      traits.forEach(function (tr, n) { tr.classList.toggle("is-fait", n < k); tr.classList.toggle("is-cours", n === k); tr.classList.remove("is-pause"); });
      void offres[k].offsetWidth;
      offres[k].classList.add("joue");
      if (!reduit && !muet() && window.NoelSon && window.NoelSon.tinte) setTimeout(function () { if (ouverte) window.NoelSon.tinte(k ? 1318.5 : 1568); }, 160);
      debut = performance.now(); reste = DUREE;
      clearTimeout(pas); pas = setTimeout(suivant, reste);
    };
    /* la suite : la seconde affiche vient toujours, sauf si quelque chose s'est ouvert par-dessus (l'ancre, elle, est effacée) */
    var suivant = function () {
      if (!ouverte) return;
      if (gene() && !survol) { fermer(); return; }
      i++;
      if (i >= offres.length) { fermer(); return; }
      montrer(i);
    };
    var ouvrir = function (aLaMain) {
      if (ouverte || eteinte || chatOuvert() || couvert() || (!aLaMain && !libre())) return;
      placer();
      ouverte = true; fois++; i = 0;
      offres.forEach(function (o) { var im = o.querySelector("img"); if (im) im.removeAttribute("loading"); });
      if (t) t.classList.add("nv-talon--grandit");
      else { var an = ancre() || { el: document.querySelector(C.ancre) }; if (an.el) (C.efface ? an.el.closest(C.efface) || an.el : an.el).classList.add("nv-ancre--grandit"); }
      v.classList.add("is-ouverte");
      montrer(0);
    };
    var fermer = function (pourDeBon) {
      clearTimeout(pas);
      if (ouverte) {
        ouverte = false;
        v.classList.remove("is-ouverte");
        if (t) t.classList.remove("nv-talon--grandit");
        [].forEach.call(document.querySelectorAll(".nv-ancre--grandit"), function (e) { e.classList.remove("nv-ancre--grandit"); });
        if (v.contains(document.activeElement) && t) t.focus();
      }
      clearTimeout(attente);
      if (pourDeBon) {
        eteinte = true;
        try { sessionStorage.setItem("noel-vitrine-off", "1"); } catch (e) { /* rien */ }
        return;
      }
      etat();
      if (fois < MAX) attente = setTimeout(essayer, ENTRE);
    };
    var essayer = function () {
      clearTimeout(attente);
      if (eteinte || fois >= MAX) return;
      if (libre()) ouvrir(false); else attente = setTimeout(essayer, 2500);
    };

    /* survol, focus : la vitrine attend */
    var tenir = function () {
      if (survol || !ouverte) return;
      survol = true; clearTimeout(pas);
      reste = Math.max(600, reste - (performance.now() - debut));
      if (traits[i]) traits[i].classList.add("is-pause");
    };
    var relacher = function () {
      if (!survol) return;
      survol = false;
      if (!ouverte) return;
      debut = performance.now();
      if (traits[i]) traits[i].classList.remove("is-pause");
      pas = setTimeout(suivant, reste);
    };
    if (!reduit && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      v.addEventListener("pointermove", function (e) {
        var r = v.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        v.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg"); v.style.setProperty("--ry", (x * 9).toFixed(2) + "deg");
        v.style.setProperty("--lx", ((x + .5) * 100).toFixed(1) + "%"); v.style.setProperty("--ly", ((y + .5) * 100).toFixed(1) + "%");
      });
      v.addEventListener("pointerleave", function () { v.style.removeProperty("--rx"); v.style.removeProperty("--ry"); });
    }
    v.addEventListener("pointerenter", tenir);
    v.addEventListener("pointerleave", relacher);
    v.addEventListener("focusin", tenir);
    v.addEventListener("focusout", function (e) { if (!v.contains(e.relatedTarget)) relacher(); });
    v.querySelector(".nv__x").addEventListener("click", function () { fermer(true); });
    v.addEventListener("keydown", function (e) { if (e.key === "Escape") fermer(true); });
    if (t) t.addEventListener("click", function () { if (ouverte) fermer(); else ouvrir(true); });

    /* la souche tourne comme une palette du hall : chaque signe qui change passe des signes au hasard, de gauche à droite */
    var tourne = function (el, vers) {
      if (!el) return;
      var de = el.textContent;
      clearInterval(el._nv);
      if (reduit || de === vers) { el.textContent = vers; return; }
      var SIGNES = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ", n = 0;
      el.classList.add("is-tourne");
      el._nv = setInterval(function () {
        n++;
        var fini = true;
        el.textContent = vers.split("").map(function (c, k) {
          if (c === de.charAt(k) || c === " " || n >= 4 + k * 2) return c;
          fini = false;
          return SIGNES.charAt((Math.random() * SIGNES.length) | 0);
        }).join("");
        if (fini) { clearInterval(el._nv); el.classList.remove("is-tourne"); }
      }, 60);
    };

    /* le talon : il apparaît après le premier écran, passe de six à trois mois, respire ; il se cache quand l'assistant s'ouvre */
    var alterne = 0;
    var tourner = function () {
      if (!t || ouverte) return;
      var vs = t.querySelectorAll(".nv-talon__v");
      alterne = (alterne + 1) % vs.length;
      [].forEach.call(vs, function (e, n) { e.classList.toggle("is-la", n === alterne); });
      if (souche && C.souche[alterne]) tourne(souche, C.souche[alterne]);
      if (!reduit) { t.classList.remove("nv-talon--respire"); void t.offsetWidth; t.classList.add("nv-talon--respire"); }
    };
    var etat = function () {
      if (!t || ouverte) return;   /* ouverte : le talon est déjà effacé sous l'affiche, rien ne bouge */
      var cache = chatOuvert() || couvert() || !placer();
      t.classList.toggle("nv-talon--cache", cache);
      t.classList.toggle("is-in", !cache && (scrollY > innerHeight * .35 || document.documentElement.scrollHeight <= innerHeight * 1.4));
    };
    var prevu = 0;
    var bientot = function () { if (!prevu) prevu = requestAnimationFrame(function () { prevu = 0; etat(); }); };
    /* une ancre qui change de taille (la carte du club qui s'élargit) replace le talon tout de suite */
    var suivies = [], ro = window.ResizeObserver ? new ResizeObserver(bientot) : null;
    var suivre = function () {
      if (!ro || !C.ancre) return;
      [].forEach.call(document.querySelectorAll(C.ancre), function (a) { if (suivies.indexOf(a) < 0) { suivies.push(a); ro.observe(a); } });
    };
    var etaitOuvert = chatOuvert();
    var surveiller = function () {
      var o = chatOuvert();
      suivre();
      etat();
      if ((o || couvert()) && ouverte) fermer();
      if (!o && etaitOuvert && !eteinte && fois < MAX) { clearTimeout(attente); attente = setTimeout(essayer, 2500); }
      etaitOuvert = o;
    };
    /* l'assistant se monte tard (import à la demande) : on regarde son état deux fois par seconde, sans écouter toute la page */
    setInterval(surveiller, 500);
    addEventListener("scroll", bientot, { passive: true });
    addEventListener("resize", function () { placer(); etat(); });
    document.addEventListener("visibilitychange", function () { if (document.hidden && ouverte) fermer(); });
    setInterval(tourner, 5200);
    setTimeout(function () { suivre(); etat(); attente = setTimeout(essayer, PREMIER); }, 800);
    /* les deux affiches se chargent avant la première vitrine : elle ne s'ouvre jamais sur un cadre vide */
    setTimeout(function () { OFFRES.forEach(function (o) { var im = new Image(); im.decoding = "async"; im.src = o.img + "-720.webp"; }); }, 2500);
    /* une porte pour le reste du site (et pour la relecture) : ouvrir la vitrine à la demande */
    window.NoelVitrine = { ouvrir: function () { ouvrir(true); }, fermer: function () { fermer(); } };
    /* minuit le 31 : la vitrine et le talon s'en vont d'eux-mêmes */
    var resteFin = Date.parse(C.fin) - Date.now();
    if (resteFin < 2147483647) setTimeout(function () { fermer(true); v.remove(); if (t) t.remove(); }, resteFin + 1000);
  }
})();
