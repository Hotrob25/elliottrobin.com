(function () {
  var racine = document.body.dataset.racine || '';
  var en = document.documentElement.lang === 'en';
  var calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ecran = document.getElementById('ecran');
  var minuteries = [];
  var NOM = 'Elliott Robin';
  var TITRE = 'Consultant, PMP®';
  var NUAGE = [3,4,14,15,24,24,33,32,33,34,32,34,44,44,45,54,53,55,64,75,74,83,83,84,95,94,95,93,105,104,115,115,114,113,113,124,123,125,125,125,134,135,135,144,144,144,143,145,143,154,153,163,165,174,175,175,182,184,183,184,185,194,194,195,203,204,215,213,215,214,213,214,225,223,225,223,224,232,235,232,235,245,244,244,243,244,244,243,244,242,243,244,245,244,243,244,245,255,252,254,255,253,254,252,255,253,265,264,265,265,265,274,272,284,285,284,284,284,284,293,294,294,293,295,294,295,304,304,304,304,304,304,313,312,314,314,314,313,315,314,314,315,314,324,324,324,324,323,324,323,323,325,325,324,335,335,332,334,333,334,334,343,344,344,344,345,345,354,355,364];
  var MOYENNES = [3.79,3.52,3.75,3.58,3.64,3.58,3.79,3.77,3.85,3.76,4.1,4.04,3.89,3.84,3.92,3.89,3.81,3.81,3.93,4.08,3.95,3.96,3.85,3.86,3.96,4.01,4.0,3.94,4.23,4.0];
  var VOLUMES = [21,50,45,21,54,62,50,61,44,18,38,42,65,20,68,52,98,166,97,74,51,70,95,78,113,110,81,72,33,11];
  var PICTO = '<svg class="picto-agent" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#2b2f4a"/><path d="M3 32c0-6 4.6-9.2 10-10.2l3 2.2 3-2.2c5.4 1 10 4.2 10 10.200z" fill="#0d0e13"/><path d="M12.8 21.7 16 28l3.2-6.300z" fill="#fff"/><path d="M15 23.300h2l.5 1.1-.8 4.400h-1.400l-.8-4.400z" fill="#0d0e13"/><path d="M13.6 17h4.800v5.200L16 24l-2.4-1.800z" fill="#d9a67c"/><ellipse cx="16" cy="12.8" rx="6.6" ry="7.6" fill="#eebd93"/><path d="M9.2 12.400C8.4 6.6 11.8 3.6 16.5 3.600c4.8 0 7.2 3.2 6.3 8.8-.5-2.3-1.5-3.7-3.2-4.4-3.2 1-6.9.8-8.4.4-.9.9-1.6 2.1-2 4z" fill="#14110e"/><path d="M8.6 11.300h14.8" stroke="#08080a" stroke-width="1.1"/><path d="M9 11.300h6.300c.3 0 .5.2.5.5 0 2.6-1.1 4.5-3.5 4.5-2.2 0-3.6-1.9-3.7-4.5 0-.3.1-.5.4-.5zM16.2 11.800c0-.3.2-.5.5-.5H23c.3 0 .4.2.4.5-.1 2.6-1.5 4.5-3.7 4.5-2.4 0-3.5-1.9-3.5-4.500z" fill="#08080a"/><path d="M10.6 14.600l2.4-2.400M18 14.600l2.4-2.4" stroke="#fff" stroke-width="0.8" stroke-linecap="round" opacity="0.8"/><path d="M14.4 18.2c1.3.3 2.6.1 3.8-.8" fill="none" stroke="#6e3f24" stroke-width="0.7" stroke-linecap="round"/><path d="M22.7 13.800c.9.3 1 1.3.7 2.3-.4 1.5-.3 3.6.6 5.4" fill="none" stroke="#dfe2ea" stroke-width="0.6" stroke-linecap="round"/></svg>';
  function charger(fichier, pret, fini) {
    if (window[pret]) { fini(); return; }
    var s = document.createElement('script');
    s.src = racine + 'assets/js/' + fichier + '.js?v=aa4bc0e069';
    s.onload = fini;
    document.head.appendChild(s);
  }
  var BELMONT = [['accueil', '#877a69'], ['brut', '#afa79c'], ['blanc', '#afa79c'], ['fume', '#afa79c'], ['carrees', '#afa79c'], ['arrondies', '#afa79c']];
  var BONJOUR = { fr: 'Bonjour', en: 'Hello', es: 'Hola', zh: '你好', hi: 'नमस्ते', ar: 'مرحبا' };
  var NOTE = '3.98';

  var T = en
    ? {
      locale: 'en-CA',
      rencontre: 'Team meeting', transcription: 'Transcript',
      moi: 'Me', lignes: [['Me', 'Clients want to filter the report by date.'], ['JT', 'And the export label is still wrong.'], ['Me', 'Let’s fix that in this sprint.'], ['agent', 'Got it. Preparing 2 cards for the PO.']],
      nomTranscription: 'Transcript agent', nomBacklog: 'Backlog agent', agent: 'In Teams', pour: 'For the Product Owner',
      cartes: [['New story', 'Filter the report by date'], ['Update to #1198', 'Fix the export label']], approuver: 'Approve', rejeter: 'Reject', approuve: 'Approved',
      filTeams: ['Meeting', 'Card to PO', 'Backlog'], filStories: ['Questions', 'Proposal', 'Backlog'],
      sprint: 'Backlog · current sprint', nouveau: 'New', actif: 'Active', maj: 'Updated',
      lignesBacklog: [['1204', 'Import the monthly file', 'Active'], ['1198', 'Fix the export label', 'Active'], ['1191', 'Add the status column', 'New']],
      nouvelle: ['1207', 'Filter the report by date'],
      chat: [['agent', 'What do you need?'], ['moi', 'Analysts want to filter the report by date.'], ['agent', 'What’s the impact of not doing it?'], ['moi', 'They export everything to Excel every week.'], ['agent', 'Who should it be assigned to?'], ['moi', 'Alex.'], ['agent', 'Current sprint?'], ['moi', 'Yes.'], ['agent', 'Here’s my proposal.']],
      proposition: ['Story proposal', 'Filter the report by date', 'As an analyst, I want to filter the report by date so I no longer export everything to Excel.', 'Assigned to Alex · Current sprint'],
      accepter: 'Accept', accepte: 'Accepted', envoye: 'Done. It’s in the backlog, in the current sprint.',
      compta: 'My accountant', etapes: ['Invoice generated', 'Receipt filed, deduction noted', 'Entry in the journal', 'Sales taxes calculated', 'Tax returns prepared', 'Deadlines added to the calendar'], ajour: 'Books up to date',
      comptaDit: 'What it tells me to do', aFaire: 'To do', aOptimiser: 'To optimize',
      rappels: [['Nov.', '30', 'GST and QST remittance', 'The amount is calculated, it just needs paying.'], ['Dec.', '15', 'Tax instalment', 'Set the money aside now.'], ['Apr.', '30', 'Tax return', 'Ready to file.']],
      conseils: [['Dividend or salary?', 'A dividend leaves you more this year.'], ['Missed deduction', 'Your home office isn’t claimed.']],
      note: 'Average score, last 40 prompts',
      bilanTitre: 'Since last time', bilan: 'You’ve clearly improved on catch-all messages: they drop from 10% to 2%, and your long requests are now much better structured. Your overall results barely move (92% first-try success, 3% corrections, 6% interruptions), so the next gain lies in messages sent too early or incomplete.',
      astuceTitre: 'Tip', astuce: ['Name the effect you want on the user', 'Say up front what the person should feel within 5 seconds, and what they must not feel.', 'Minimal page: within 5 seconds, you should think “this is simple”.'],
      nuage: 'Rated prompts, by day (1 to 5)', courbe: 'Average score, day by day',
      statsCoach: ['Prompts analyzed', 'Agent calls', 'Tokens written', 'Interruptions'],
      pbProgramme: 'Alpha program', pbStatut: 'Steering committee status', pbFil: ['Actual', 'Projection', 'Deliverables'],
      pbValeur: 'Value delivered', pbRealisation: 'Completion', pbCible: 'Target', pbVolet: 'Stream ', pbLivrable: 'Deliverable', pbReel: 'Actual', pbProjete: 'Projected',
      pbLignes: [['Mobile app', 100, 100], ['New website', 85, 100], ['Loyalty program', 55, 90], ['Virtual call center', 40, 85], ['Sales dashboard', 20, 75], ['Satisfaction survey', 10, 60]],
      barreMac: 'Mac menu bar',
      frappes: 'Keystrokes per day, on average', statsFrappes: ['Daily record', 'Words per day', 'Best minute', 'Corrections'], parHeure: 'By hour of the day',
      perf: 'Mac performance', processeur: 'Processor', statsPerf: ['GPU', 'Memory', 'Peak, last minute', 'Swap'], memoire: ' / 48 GB', go: ' GB', quiOccupe: 'What’s using the processor', occupants: ['Claude Code', 'Simulators', 'Rest of the Mac'],
      lTitre: 'What language does the world write in?', lPhrase: function (m, l) { return '<b>' + m + ' million people</b> write every day in ' + l + '.'; },
      lNoms: { fr: 'French', en: 'English', es: 'Spanish', zh: 'Mandarin', hi: 'Hindi', ar: 'Arabic' }, lDepart: 'en',
      mFil: ['Decide', 'Verify', 'Test', 'Iterate'],
      chrono: 'Worked today', statsChrono: ['Billable', 'Sessions', 'This week', 'Rounding'], arrondi: '¼ hour', frise: 'The day'
    }
    : {
      locale: 'fr-CA',
      rencontre: 'Rencontre d’équipe', transcription: 'Transcription',
      moi: 'Moi', lignes: [['Moi', 'Les clients veulent filtrer le rapport par date.'], ['JT', 'Et le libellé de l’export est encore mauvais.'], ['Moi', 'On règle ça dans ce sprint.'], ['agent', 'C’est noté. Je prépare 2 cartes pour le PO.']],
      nomTranscription: 'Agent de transcription', nomBacklog: 'Agent du backlog', agent: 'Dans Teams', pour: 'Pour le Product Owner',
      cartes: [['Nouvelle story', 'Filtrer le rapport par date'], ['Mise à jour de #1198', 'Corriger le libellé de l’export']], approuver: 'Approuver', rejeter: 'Rejeter', approuve: 'Approuvée',
      filTeams: ['Rencontre', 'Carte au PO', 'Backlog'], filStories: ['Questions', 'Proposition', 'Backlog'],
      sprint: 'Backlog · sprint courant', nouveau: 'Nouveau', actif: 'Actif', maj: 'Mise à jour',
      lignesBacklog: [['1204', 'Importer le fichier du mois', 'Actif'], ['1198', 'Corriger le libellé de l’export', 'Actif'], ['1191', 'Ajouter la colonne Statut', 'Nouveau']],
      nouvelle: ['1207', 'Filtrer le rapport par date'],
      chat: [['agent', 'Quel est ton besoin ?'], ['moi', 'Les analystes veulent filtrer le rapport par date.'], ['agent', 'Quel est l’impact de ne pas le faire ?'], ['moi', 'Ils exportent tout dans Excel chaque semaine.'], ['agent', 'On l’assigne à qui ?'], ['moi', 'À Alex.'], ['agent', 'Sprint courant ?'], ['moi', 'Oui.'], ['agent', 'Voici ma proposition.']],
      proposition: ['Proposition de story', 'Filtrer le rapport par date', 'En tant qu’analyste, je veux filtrer le rapport par date pour ne plus tout exporter dans Excel.', 'Assignée à Alex · Sprint courant'],
      accepter: 'Accepter', accepte: 'Acceptée', envoye: 'C’est fait. Elle est au backlog, dans le sprint courant.',
      compta: 'Mon comptable', etapes: ['Facture générée', 'Reçu classé, déduction notée', 'Écriture au journal', 'TPS et TVQ calculées', 'Déclarations préparées', 'Échéances au calendrier'], ajour: 'Livres à jour',
      comptaDit: 'Ce qu’il me dit de faire', aFaire: 'À faire', aOptimiser: 'À optimiser',
      rappels: [['30', 'nov.', 'Remise TPS et TVQ', 'Le montant est calculé, il reste à payer.'], ['15', 'déc.', 'Acompte d’impôt', 'Mets la somme de côté dès maintenant.'], ['30', 'avr.', 'Déclaration de revenus', 'Prête à transmettre.']],
      conseils: [['Dividende ou salaire ?', 'Le dividende te laisse plus cette année.'], ['Déduction oubliée', 'Ton bureau à domicile n’est pas réclamé.']],
      note: 'Note moyenne, 40 derniers prompts',
      bilanTitre: 'Depuis la dernière fois', bilan: 'Tu as nettement progressé sur les messages fourre-tout : ils passent de 10 % à 2 %, et tes longues demandes sont maintenant bien mieux structurées. Tes résultats globaux, eux, ne bougent presque pas (92 % de réussite du premier coup, 3 % de corrections, 6 % d’interruptions), donc le prochain gain se trouve dans les messages envoyés trop tôt ou incomplets.',
      astuceTitre: 'Astuce', astuce: ['Nomme l’effet voulu sur l’utilisateur', 'Dis d’avance ce que la personne doit ressentir en 5 secondes, et ce qu’elle ne doit surtout pas ressentir.', 'Page minimaliste : en 5 secondes, on doit se dire « c’est tout simple ».'],
      nuage: 'Prompts notés, par jour (1 à 5)', courbe: 'Note moyenne, jour par jour',
      statsCoach: ['Prompts analysés', 'Appels d’agents', 'Tokens écrits', 'Interruptions'],
      pbProgramme: 'Programme Alpha', pbStatut: 'Statut au comité de gestion', pbFil: ['Réel', 'Projection', 'Livrables'],
      pbValeur: 'Valeur livrée', pbRealisation: 'Réalisation', pbCible: 'Cible', pbVolet: 'Volet ', pbLivrable: 'Livrable', pbReel: 'Réel', pbProjete: 'Projeté',
      pbLignes: [['Application mobile', 100, 100], ['Nouveau site web', 85, 100], ['Programme de fidélité', 55, 90], ['Centre d’appels virtuel', 40, 85], ['Tableau de bord des ventes', 20, 75], ['Sondage de satisfaction', 10, 60]],
      barreMac: 'Barre d’état du Mac',
      frappes: 'Frappes par jour, en moyenne', statsFrappes: ['Record d’une journée', 'Mots par jour', 'Meilleure minute', 'Corrections'], parHeure: 'Par heure de la journée',
      perf: 'Performance du Mac', processeur: 'Processeur', statsPerf: ['GPU', 'Mémoire', 'Pic, dernière minute', 'Swap'], memoire: ' / 48 Go', go: ' Go', quiOccupe: 'Qui occupe le processeur', occupants: ['Claude Code', 'Simulateurs', 'Reste du Mac'],
      lTitre: 'Dans quelle langue le monde écrit-il ?', lPhrase: function (m, l) { return '<b>' + m + ' millions de personnes</b> écrivent au quotidien en ' + l + '.'; },
      lNoms: { fr: 'français', en: 'anglais', es: 'espagnol', zh: 'mandarin', hi: 'hindi', ar: 'arabe' }, lDepart: 'fr',
      mFil: ['Décider', 'Vérifier', 'Tester', 'Itérer'],
      chrono: 'Travaillé aujourd’hui', statsChrono: ['Facturable', 'Séances', 'Cette semaine', 'Arrondi'], arrondi: '¼ d’heure', frise: 'La journée'
    };

  function apres(ms, f) { minuteries.push(setTimeout(f, calme ? 0 : ms)); }
  var BATTEMENT = 1000, LIRE = 1600, TENIR = 4000;
  function boucle(nom, ms) { if (!calme) apres(ms, function () { montrer(nom); }); }
  function arreter() {
    minuteries.forEach(clearTimeout);
    minuteries = [];
  }

  function ecrire(c, mot, titre) {
    c.innerHTML = '<div class="nom-bloc"><p class="nom-ecrit"><span></span><i class="curseur"></i><span class="reste">' + mot + '</span><i class="point"></i></p>' + (titre ? '<p class="nom-titre">' + titre + '</p>' : '') + '</div>';
    var p = c.querySelector('.nom-ecrit'), texte = p.firstChild, curseur = p.querySelector('.curseur'), reste = p.querySelector('.reste');
    for (var i = 1; i <= mot.length; i++) {
      (function (n) { apres(300 + n * 80, function () { texte.textContent = mot.slice(0, n); reste.textContent = mot.slice(n); }); })(i);
    }
    var fin = 300 + mot.length * 80;
    apres(fin + 500, function () {
      curseur.remove();
      p.classList.add('pose');
    });
    apres(fin + 1100, function () { p.querySelector('.point').classList.add('vue'); });
    if (titre) apres(fin + 1600, function () { c.querySelector('.nom-titre').classList.add('vue'); });
  }

  var scenes = {
    accueil: function (c) {
      ecrire(c, NOM, TITRE);
    },

    clavier: function (c) {
      c.innerHTML = '<canvas class="u-toile" role="img" aria-label="' + (en ? 'A Good Keyboard opening animations' : 'Les ouvertures d’Un bon clavier') + '"></canvas>';
      charger('ouvertures', 'OUVERTURES', function () {
        if (!ecran.contains(c)) return;
        var o = window.OUVERTURES, toile = c.firstChild, g = toile.getContext('2d'), RETENU = 4.5, FONDU = 0.8, PAUSE = 0.7;
        var r = Math.min(window.devicePixelRatio || 1, 2);
        toile.width = Math.round(toile.clientWidth * r);
        toile.height = Math.round(toile.clientHeight * r);
        var k = toile.width / o.W, y0 = (toile.height - o.H * k) / 2, pal = Object.assign({}, o.pal, { bg: '#ffffff' });
        var paquet = [o.liste[0]], courante, t = 0, avant = 0;
        function brasser() {
          var reste = o.liste.filter(function (i) { return i !== courante; });
          while (reste.length) paquet.push(reste.splice(Math.floor(Math.random() * reste.length), 1)[0]);
        }
        function suivante() {
          if (!paquet.length) brasser();
          courante = paquet.shift();
          t = 0;
        }
        function dessiner() {
          g.setTransform(k, 0, 0, k, 0, y0);
          g.globalAlpha = 1;
          g.globalCompositeOperation = 'source-over';
          g.fillStyle = pal.bg;
          g.fillRect(0, -y0 / k, o.W, toile.height / k);
          g.save();
          if (courante.shift) g.translate(-courante.shift, 0);
          courante.draw(g, Math.min(t, courante.dur), pal);
          g.restore();
          var reste = courante.dur + RETENU - t;
          if (reste < FONDU) {
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.globalAlpha = 1 - Math.max(0, reste) / FONDU;
            g.fillStyle = pal.bg;
            g.fillRect(0, 0, toile.width, toile.height);
          }
        }
        suivante();
        if (calme) { t = courante.dur; dessiner(); return; }
        function image(maintenant) {
          if (!ecran.contains(c)) return;
          t += Math.min(0.05, avant ? (maintenant - avant) / 1000 : 0);
          avant = maintenant;
          if (t > courante.dur + RETENU + PAUSE) suivante();
          dessiner();
          requestAnimationFrame(image);
        }
        requestAnimationFrame(image);
      });
    },

    langues: function (c) {
      c.innerHTML = '<p class="l-mot"><span></span><i></i></p><div class="l-carte"><b class="l-balai"></b></div><p class="l-chiffre"></p><p class="l-phrase"></p><ul class="l-puces"></ul>';
      charger('carte-langues', 'CARTE_LANGUES', function () {
        if (!ecran.contains(c)) return;
        var d = window.CARTE_LANGUES;
        var ordre = [T.lDepart].concat(d.langues.filter(function (k) { return k !== T.lDepart; }));
        var cadre = d.vue.split(' ').map(Number);
        c.querySelector('.l-carte').insertAdjacentHTML('afterbegin', '<svg viewBox="' + d.vue + '" role="img" aria-label="' + T.lTitre + '">' + d.chemins.map(function (p) { return '<path d="' + p + '"/>'; }).join('') + '</svg>');
        var formes = c.querySelectorAll('.l-carte path');
        formes.forEach(function (f) { f.style.transitionDelay = Math.round((f.getBBox().x - cadre[0]) / cadre[2] * 1000) + 'ms'; });
        var puces = c.querySelector('.l-puces'), mot = c.querySelector('.l-mot span'), chiffre = c.querySelector('.l-chiffre'), phrase = c.querySelector('.l-phrase');
        puces.innerHTML = ordre.map(function (k) { return '<li>' + T.lNoms[k] + '</li>'; }).join('');
        function ecrit(n) { return n.toLocaleString(T.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }
        function langue(i) {
          var k = ordre[i], rang = d.langues.indexOf(k), lettres = Array.from(BONJOUR[k]);
          mot.textContent = '';
          lettres.forEach(function (l, n) {
            apres(n * 95, function () { mot.textContent = lettres.slice(0, n + 1).join(''); });
          });
          formes.forEach(function (f, n) { f.setAttribute('class', 'pas' + d.parts[n].charAt(rang)); });
          var balai = c.querySelector('.l-balai'), neuf = balai.cloneNode();
          balai.parentNode.replaceChild(neuf, balai);
          for (var s = 1; s <= 16; s++) {
            (function (s) { apres(s * 60, function () { chiffre.textContent = pct(ecrit(d.pourcents[k] * s / 16)); }); })(s);
          }
          phrase.innerHTML = T.lPhrase(nombre(d.millions[k]), T.lNoms[k]);
          for (var n = 0; n < puces.children.length; n++) puces.children[n].classList.toggle('active', n === i);
          if (!calme) apres(4000, function () { langue((i + 1) % ordre.length); });
        }
        langue(0);
      });
    },

    methode: function (c) {
      c.innerHTML = '<canvas class="m-toile" aria-hidden="true"></canvas><ol class="fil"><li>' + T.mFil.join('</li><li>') + '</li></ol>';
      var toile = c.firstChild, puces = c.lastChild.children, g = toile.getContext('2d');
      var r = Math.min(window.devicePixelRatio || 1, 3), W = toile.clientWidth, H = toile.clientHeight;
      toile.width = W * r;
      toile.height = H * r;
      g.scale(r, r);
      var PASSE = 2500, CHASSE = 4 * PASSE, DUREE = CHASSE + 9700, NIVEAUX = [1, 0.62, 0.34, 0.14, 0];
      var pas = W * 0.066, milieu = H * 0.47, points = [], debut = 0;
      function branche(a, b, o1, o2) {
        var dx = b[0] - a[0], dy = b[1] - a[1], long = Math.hypot(dx, dy), n = Math.round(long / pas);
        for (var i = 0; i <= n; i++) {
          for (var k = -1; k <= 1; k++) {
            var x = a[0] + dx * i / n - dy / long * k * pas, y = a[1] + dy * i / n + dx / long * k * pas;
            var pris = points.some(function (p) { return Math.hypot(p.x - x, p.y - y) < pas * 0.7; });
            if (!pris) points.push({ x: x, y: y, o: o1 + (o2 - o1) * i / n });
          }
        }
      }
      var coude = [W * 0.39, milieu + W * 0.28];
      branche([W * 0.13, milieu + W * 0.02], coude, 0, 0.33);
      branche(coude, [W * 0.87, milieu - W * 0.31], 0.33, 1);
      var d1 = [Math.SQRT1_2, Math.SQRT1_2], d2 = [W * 0.48, -W * 0.59], l2 = Math.hypot(d2[0], d2[1]);
      d2 = [d2[0] / l2, d2[1] / l2];
      var e1 = [coude[0] - d1[1] * pas, coude[1] + d1[0] * pas], e2 = [coude[0] - d2[1] * pas, coude[1] + d2[0] * pas];
      var s1 = ((e2[0] - e1[0]) * d2[1] - (e2[1] - e1[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0]);
      var fuyard = { x: e1[0] + d1[0] * s1, y: e1[1] + d1[1] * s1, o: 0.33 };
      points.push(fuyard);
      var A = [W * 0.74, H * 0.7], B = [W * 0.24, H * 0.27], C = [W * 0.8, H * 0.22];
      function adoucir(k) { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }
      function suivre(h) {
        var K = [[0, fuyard.lx, fuyard.ly], [800, A[0], A[1]], [1900, A[0], A[1]], [2130, B[0], B[1]], [4400, B[0], B[1]], [4401, C[0], C[1]], [6300, C[0], C[1]], [7200, fuyard.x, fuyard.y]];
        for (var i = 1; i < K.length; i++) {
          if (h < K[i][0]) {
            var k = adoucir((h - K[i - 1][0]) / (K[i][0] - K[i - 1][0]));
            return [K[i - 1][1] + (K[i][1] - K[i - 1][1]) * k, K[i - 1][2] + (K[i][2] - K[i - 1][2]) * k];
          }
        }
        return [fuyard.x, fuyard.y];
      }
      function balai(y, sens) {
        var trace = g.createLinearGradient(0, y - sens * pas * 2, 0, y);
        trace.addColorStop(0, 'rgba(59,113,45,0)');
        trace.addColorStop(1, 'rgba(59,113,45,0.08)');
        g.fillStyle = trace;
        g.fillRect(0, Math.min(y, y - sens * pas * 2), W, pas * 2);
        g.fillStyle = 'rgba(59,113,45,0.45)';
        g.fillRect(0, y, W, 1);
      }
      function melanger() {
        points.forEach(function (p) {
          p.tour = p === fuyard ? 9 : Math.min(3, Math.floor(Math.random() * 4.4));
          p.a = W * (0.14 + Math.random() * 0.34);
          p.ph = Math.random() * 6.28;
          p.w = 0.0005 + Math.random() * 0.0009;
          p.n = 1; p.v = 0; p.f = 0;
        });
      }
      function dessiner(t) {
        var tour = Math.floor(t / PASSE), fin = tour >= 4, h = t - CHASSE;
        var ligne = fin ? -1 : H * 0.08 + Math.min(1, (t % PASSE) / (PASSE * 0.85)) * H * 0.84;
        var fondu = t > DUREE - 600 ? (DUREE - t) / 600 : 1;
        var onde = h >= 7300 ? (h - 7300) / 1300 : -1;
        var taille = W * 0.021;
        g.clearRect(0, 0, W, H);
        points.forEach(function (p) {
          var faits = fin ? 4 : tour + (ligne >= p.y ? 1 : 0), place = faits > p.tour;
          if (place && !p.v) p.f = 1;
          p.n += (NIVEAUX[faits] - p.n) * 0.06;
          p.v += ((place ? 1 : 0) - p.v) * 0.08;
          if (p.v < 0.002 && !place) p.v = 0;
          var libre = p.n * (1 - p.v), alpha = fondu;
          if (p === fuyard) libre = Math.max(libre, 0.6);
          var px = p.x + Math.cos(t * p.w + p.ph) * p.a * libre, py = p.y + Math.sin(t * p.w * 1.3 + p.ph * 2) * p.a * 1.5 * libre;
          var rayon = taille * (1 + 0.45 * Math.max(0, 1 - Math.abs(p.o - onde) / 0.14));
          if (p === fuyard) {
            if (!fin) { p.lx = px; p.ly = py; } else {
              var q = suivre(h);
              px = q[0];
              py = q[1];
              if (h < 5000) { px += Math.sin(h * 0.006) * W * 0.012; py += Math.cos(h * 0.0045) * W * 0.012; }
              else if (h < 5900) { px += Math.sin(h * 0.06) * W * 0.008; py += Math.cos(h * 0.05) * W * 0.008; }
              if (h >= 3620 && h < 4700) alpha *= h < 3760 ? 1 - (h - 3620) / 140 : h < 4500 ? 0 : (h - 4500) / 200;
              p.v = h >= 5900 ? 1 : 0;
              if (h >= 5900 && h < 5960) p.f = 1;
              if (h >= 7200 && h < 7260) p.f = 1;
              if (h >= 7200 && h < 7500) rayon *= 1 + 0.6 * (1 - (h - 7200) / 300);
            }
          }
          if (p.f > 0.02) {
            g.strokeStyle = 'rgba(59,113,45,' + p.f * 0.3 + ')';
            g.lineWidth = 1;
            g.beginPath();
            g.arc(px, py, rayon + (1 - p.f) * pas * 0.7, 0, 6.29);
            g.stroke();
            p.f *= 0.95;
          }
          g.fillStyle = 'rgba(' + Math.round(186 - 127 * p.v) + ',' + Math.round(191 - 78 * p.v) + ',' + Math.round(196 - 151 * p.v) + ',' + alpha + ')';
          g.beginPath();
          g.arc(px, py, rayon, 0, 6.29);
          g.fill();
        });
        if (ligne >= 0) balai(ligne, 1);
        if (h >= 900 && h < 2300) balai(H * 0.08 + (h - 900) / 1400 * H * 0.84, 1);
        if (h >= 2700 && h < 4100) balai(H * 0.92 - (h - 2700) / 1400 * H * 0.84, -1);
        if (h >= 4900 && h < 6200) {
          var k = adoucir((h - 4900) / 1000), net = h < 5900 ? 0.45 : 0.45 * (6200 - h) / 300;
          g.fillStyle = 'rgba(59,113,45,' + net + ')';
          g.fillRect(0, C[1] * k, W, 1);
          g.fillRect(C[0] * k, 0, 1, H);
        }
        for (var n = 0; n < puces.length; n++) puces[n].classList.toggle('fait', n <= tour);
      }
      melanger();
      if (calme) {
        points.forEach(function (p) { p.n = 0; p.v = 1; });
        dessiner(CHASSE + 8900);
        return;
      }
      function image(maintenant) {
        if (!ecran.contains(c)) return;
        if (!debut) debut = maintenant;
        if (maintenant - debut >= DUREE) { debut = maintenant; melanger(); }
        dessiner(maintenant - debut);
        requestAnimationFrame(image);
      }
      requestAnimationFrame(image);
    },

    belmont: function (c) {
      c.innerHTML = '<div class="b-cadre">' + BELMONT.map(function (e) { return '<img src="' + racine + 'assets/img/belmont-' + e[0] + '.jpg" alt="">'; }).join('') + '</div>';
      var images = c.querySelectorAll('img'), rang = 0, avant = null;
      function etape(i) {
        var image = images[i], ancienne = avant;
        image.style.zIndex = ++rang;
        image.classList.add('vue');
        c.style.background = BELMONT[i][1];
        avant = image;
        if (ancienne) apres(1000, function () { ancienne.classList.remove('vue'); });
        if (!calme) apres(3000, function () { etape((i + 1) % images.length); });
      }
      etape(0);
    },

    teams: function (c) {
      var aller = fil(c, T.filTeams);
      var vue = aller(0, '<div class="t-entete"><b>' + T.rencontre + '</b><span>' + T.transcription + '</span></div><div class="t-lignes"></div>');
      T.lignes.forEach(function (l, i) {
        var qui = l[0] === 'agent' ? PICTO : '<i' + (l[0] === T.moi ? ' class="moi"' : '') + '>' + l[0] + '</i>';
        apres(400 + i * BATTEMENT, function () {
          vue.querySelector('.t-lignes').insertAdjacentHTML('beforeend', '<div class="t-ligne">' + qui + '<span>' + l[1] + '</span></div>');
        });
      });
      var cartesA = 400 + (T.lignes.length - 1) * BATTEMENT + LIRE;
      apres(cartesA, function () {
        var cartes = T.cartes.map(function (k) {
          return '<div class="carte-po"><small>' + k[0] + '</small><b>' + k[1] + '</b><div class="boutons"><span class="oui">' + T.approuver + '</span><span>' + T.rejeter + '</span></div></div>';
        }).join('');
        vue = aller(1, enteteAgent(T.nomTranscription, T.pour) + '<div class="t-cartes">' + cartes + '</div>');
      });
      [0, 1].forEach(function (i) {
        apres(cartesA + (i + 1) * BATTEMENT, function () {
          var carte = vue.querySelectorAll('.carte-po')[i];
          carte.classList.add('faite');
          carte.querySelector('.oui').textContent = T.approuve;
        });
      });
      var backlogA = cartesA + 2 * BATTEMENT + LIRE;
      apres(backlogA, function () { vue = aller(2, backlog()); });
      apres(backlogA + BATTEMENT, function () { ajouterStory(vue); });
      apres(backlogA + 2 * BATTEMENT, function () {
        var ligne = vue.querySelectorAll('.ado-ligne')[2];
        ligne.classList.add('maj');
        ligne.querySelector('em').textContent = T.maj;
      });
      boucle('teams', backlogA + 2 * BATTEMENT + TENIR);
    },

    stories: function (c) {
      var aller = fil(c, T.filStories);
      var vue = aller(0, enteteAgent(T.nomBacklog, T.agent) + '<div class="chat"></div>');
      var chat = vue.querySelector('.chat');
      ecrireChat(vue, T.chat);
      var carteA = 400 + T.chat.length * BATTEMENT;
      apres(carteA, function () {
        var p = T.proposition;
        glisser(chat, '<div class="carte-po carte-adaptative"><small>' + p[0] + '</small><b>' + p[1] + '</b><p>' + p[2] + '</p><span class="meta">' + p[3] + '</span><div class="boutons"><span class="oui">' + T.accepter + '</span><span>' + T.rejeter + '</span></div></div>');
        c.querySelectorAll('.fil li')[1].classList.add('fait');
      });
      var accepteA = carteA + BATTEMENT + LIRE;
      apres(accepteA, function () {
        var carte = chat.querySelector('.carte-adaptative');
        carte.classList.add('faite');
        carte.querySelector('.oui').textContent = T.accepte;
      });
      apres(accepteA + BATTEMENT, function () { ecrireChat(vue, [['agent', T.envoye]], 0); });
      var fin = accepteA + BATTEMENT + LIRE;
      apres(fin, function () { vue = aller(2, backlog()); });
      apres(fin + BATTEMENT, function () { ajouterStory(vue); });
      boucle('stories', fin + BATTEMENT + TENIR);
    },

    powerbi: function (c) {
      var aller = fil(c, T.pbFil);
      var entete = '<div class="pb-entete"><b>' + T.pbProgramme + '</b><span>' + T.pbStatut + '</span></div>';
      var pages = [
        entete + blocPb(T.pbValeur, 47, [55, 49, 44, 38], 'reel') + blocPb(T.pbRealisation, 62, [68, 66, 57, 52], 'reel'),
        entete + blocPb(T.pbValeur, 84, [93, 88, 79, 74], 'projete', 90) + blocPb(T.pbRealisation, 89, [96, 90, 87, 83], 'projete'),
        entete + '<div class="pb-table"><div class="pb-ligne pb-tete"><span>' + T.pbLivrable + '</span><span>' + T.pbReel + '</span><span>' + T.pbProjete + '</span></div>' +
          T.pbLignes.map(function (l) {
            return '<div class="pb-ligne' + (l[1] === 100 ? ' fini' : '') + '"><span>' + l[0] + '</span><b>' + pct(l[1]) + '</b><b>' + pct(l[2]) + '</b></div>';
          }).join('') + '</div>'
      ];
      function page(i) {
        var vue = aller(i, pages[i]);
        apres(80, function () {
          vue.querySelectorAll('.pb-arc').forEach(function (a) { a.style.strokeDashoffset = 100 - a.dataset.v; });
        });
        if (!calme) apres(5500, function () { page((i + 1) % pages.length); });
      }
      page(0);
    },

    comptable: function (c) {
      c.innerHTML = '<h4>' + T.compta + '</h4><ol><li>' + T.etapes.join('</li><li>') + '</li></ol><p class="a-jour">' + T.ajour + '</p>';
      var etapes = c.querySelectorAll('li');
      etapes.forEach(function (e, i) {
        apres(400 + i * 450, function () { e.classList.add('fait'); });
      });
      var fin = 400 + etapes.length * 450;
      apres(fin, function () { c.querySelector('.a-jour').classList.add('vue'); });
      apres(fin + 1300, function () {
        c.innerHTML = '<h4>' + T.comptaDit + '</h4><h5>' + T.aFaire + '</h5>' +
          T.rappels.map(function (r) {
            return '<div class="carte"><span class="quand">' + r[0] + '<br>' + r[1] + '</span><p><b>' + r[2] + '</b>' + r[3] + '</p></div>';
          }).join('') + '<h5>' + T.aOptimiser + '</h5>' +
          T.conseils.map(function (r) {
            return '<div class="carte gain"><p><b>' + r[0] + '</b>' + r[1] + '</p></div>';
          }).join('');
        c.getBoundingClientRect();
        c.querySelectorAll('.carte').forEach(function (e, i) {
          apres(150 + i * 420, function () { e.classList.add('vue'); });
        });
      });
      boucle('comptable', fin + 1300 + 6500);
    },

    coach: function (c) {
      var chiffres = [nombre(8169), nombre(294405), nombre(241) + ' M', nombre(462)];
      var note = NOTE.replace('.', en ? '.' : ',') + ' / 5';
      var pages = [
        '<h4>' + T.note + '</h4><span class="grand">' + note + '</span>' + grille(T.statsCoach, chiffres) +
          '<h4>' + T.nuage + '</h4>' + nuage() + '<h4>' + T.courbe + '</h4>' + courbe(),
        '<div class="coach-note"><h4>' + T.bilanTitre + '</h4><p>' + T.bilan + '</p></div>' +
          '<div class="coach-note astuce"><h4>' + T.astuceTitre + '</h4><b>' + T.astuce[0] + '</b><p>' + T.astuce[1] + '</p><p class="exemple">' + T.astuce[2] + '</p></div>'
      ];
      c.classList.add('c-mac');
      c.innerHTML = barreMac(note);
      function page(i) {
        var ancienne = c.querySelector('.mac-menu');
        if (ancienne) ancienne.remove();
        c.insertAdjacentHTML('beforeend', '<div class="mac-menu">' + pages[i] + '</div>');
        if (!calme) apres(7000, function () { page(1 - i); });
      }
      apres(300, function () { page(0); });
    },

    widgets: function (c) {
      var heures = [36041, 38654, 36601, 28022, 23518, 12058, 12492, 9772, 10569, 18807, 14798, 13262, 10813, 6386, 4044, 20858, 18602, 24652, 7054];
      var etiquettes = heures.map(function (_, i) { return [0, 7, 13, 18].indexOf(i) >= 0 ? (i + 5) + ' h' : ''; });
      var virgule = function (t) { return en ? t : t.replace('.', ','); };
      var occupation = [31, 24, 13], processeur = 68;
      var pages = [
        function (zone) {
          zone.innerHTML = '<h4>' + T.frappes + '</h4><span class="grand">' + nombre(24027) + '</span>' +
            grille(T.statsFrappes, [nombre(41909), nombre(3804), nombre(450), pct(5)]) + '<h4>' + T.parHeure + '</h4>' + barres(heures, etiquettes);
          apres(250, function () { monterBarres(zone, heures); });
        },
        function (zone) {
          zone.innerHTML = '<h4>' + T.processeur + '</h4><span class="grand">' + pct(processeur) + '</span>' +
            grille(T.statsPerf, [pct(54), virgule('39.2') + T.memoire, pct(91), virgule('6.1') + T.go]) + '<h4>' + T.quiOccupe + '</h4>' +
            '<div class="jauges">' + T.occupants.map(function (n, i) { return '<div><span>' + n + '</span><i><b></b></i><em>' + pct(occupation[i]) + '</em></div>'; }).join('') + '</div>';
          apres(250, function () {
            zone.querySelectorAll('.jauges b').forEach(function (b, i) { b.style.width = (occupation[i] / processeur * 100) + '%'; });
          });
        },
        function (zone) {
          zone.innerHTML = '<h4>' + T.chrono + '</h4><span class="grand">7 h 46</span>' +
            grille(T.statsChrono, ['7 h 30', '3', '38 h 15', T.arrondi]) + '<h4>' + T.frise + '</h4>' +
            '<div class="frise"><i></i><i></i><i></i></div>' +
            '<div class="frise-heures"><span>8 h</span><span>12 h</span><span>16 h</span></div>';
        }
      ];
      var picto = [
        '<path d="M1 3.5h14a.9.9 0 0 1 .9.9v7.2a.9.9 0 0 1-.9.9H1a.9.9 0 0 1-.9-.9V4.4A.9.9 0 0 1 1 3.5Z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3 6.4h1.4M6 6.4h1.4M9 6.4h1.4M12 6.4h1.4M4.6 9.6h6.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
        '<path d="M2 12.6a7 7 0 1 1 12 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M8 9.4 11 5.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="8" cy="9.6" r="1.2" fill="currentColor"/>',
        '<circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.2V8l2.6 1.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>'
      ];
      var textes = [nombre(24027), pct(processeur), '7 h 46'];
      c.classList.add('c-mac');
      c.innerHTML = '<p class="mac-lieu">' + T.barreMac + '</p><div class="mac-barre mac-widgets">' + textes.map(function (t, i) {
        return '<span class="mac-item"><svg viewBox="0 0 16 16" aria-hidden="true">' + picto[i] + '</svg>' + t + '</span>';
      }).join('') + '</div>';
      var items = c.querySelectorAll('.mac-item');
      function page(i) {
        var ancienne = c.querySelector('.mac-menu');
        if (ancienne) ancienne.remove();
        items.forEach(function (e, n) { e.classList.toggle('actif', n === i); });
        c.insertAdjacentHTML('beforeend', '<div class="mac-menu"></div>');
        pages[i](c.querySelector('.mac-menu'));
        if (!calme) apres(5500, function () { page((i + 1) % pages.length); });
      }
      apres(300, function () { page(0); });
    }
  };

  function nombre(n) { return n.toLocaleString(T.locale); }
  function pct(n) { return n + (en ? '%' : ' %'); }

  function grille(noms, valeurs) {
    return '<dl class="grille">' + noms.map(function (n, i) { return '<div><dt>' + n + '</dt><dd>' + valeurs[i] + '</dd></div>'; }).join('') + '</dl>';
  }

  function nuage() {
    var jours = 36;
    var points = NUAGE.map(function (v, i) {
      var note = v % 10, x = 2 + Math.floor(v / 10) / jours * 96;
      var y = 22 - (note - 1) * 5 + ((i * 37 % 11) - 5) * 0.32;
      return '<circle class="n' + note + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="0.65"/>';
    }).join('');
    return '<svg class="nuage" viewBox="0 0 100 25" role="img" aria-label="' + T.nuage + '">' + points + '</svg>';
  }

  function courbe() {
    var n = MOYENNES.length, gauche = 8, largeur = 90, haut = 3, hauteur = 46;
    var x = function (i) { return gauche + i / (n - 1) * largeur; };
    var y = function (note) { return haut + (5 - note) / 2 * hauteur; };
    var maxVolume = Math.max.apply(null, VOLUMES);
    var lignes = [5, 4, 3].map(function (v) {
      return '<line x1="' + gauche + '" x2="100" y1="' + y(v) + '" y2="' + y(v) + '"/><text x="0" y="' + (y(v) + 1.3) + '">' + v + '</text>';
    }).join('');
    var volumes = VOLUMES.map(function (v, i) {
      var h = v / maxVolume * 12;
      return '<rect x="' + (x(i) - 0.9).toFixed(1) + '" y="' + (haut + hauteur - h).toFixed(1) + '" width="1.8" height="' + h.toFixed(1) + '"/>';
    }).join('');
    var trace = MOYENNES.map(function (m, i) { return x(i).toFixed(1) + ',' + y(Math.max(m, 3)).toFixed(1); }).join(' ');
    var points = MOYENNES.map(function (m, i) { return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(Math.max(m, 3)).toFixed(1) + '" r="0.9"/>'; }).join('');
    return '<svg class="courbe" viewBox="0 0 100 52" role="img" aria-label="' + T.courbe + '">' + lignes + volumes + '<polyline points="' + trace + '"/>' + points + '</svg>';
  }

  function barres(valeurs, etiquettes) {
    return '<div class="barres">' + valeurs.map(function (_, i) { return '<div class="barre"><b></b><span>' + etiquettes[i] + '</span></div>'; }).join('') + '</div>';
  }

  function monterBarres(c, valeurs) {
    var max = Math.max.apply(null, valeurs);
    c.querySelectorAll('.barre b').forEach(function (b, i) { b.style.height = (valeurs[i] / max * 78) + '%'; });
  }

  function blocPb(titre, valeur, volets, genre, cible) {
    var repere = cible ? '<path class="pb-repere" d="M80.4 40.1 95.7 35.2"/>' : '';
    return '<section class="pb-bloc ' + genre + '"><h4>' + titre + (cible ? '<small>' + T.pbCible + ' ' + pct(cible) + '</small>' : '') + '</h4><div class="pb-rangee">' +
      '<svg class="pb-jauge" viewBox="0 0 100 56" role="img" aria-label="' + titre + ' ' + pct(valeur) + '"><path class="pb-fond" pathLength="100" d="M10 50A40 40 0 0 1 90 50"/><path class="pb-arc" data-v="' + valeur + '" pathLength="100" d="M10 50A40 40 0 0 1 90 50"/>' + repere + '<text x="50" y="50">' + pct(valeur) + '</text></svg>' +
      '<div class="pb-tuiles">' + volets.map(function (v, i) { return '<div><small>' + T.pbVolet + (i + 1) + '</small><b>' + pct(v) + '</b></div>'; }).join('') + '</div></div></section>';
  }

  function fil(c, noms) {
    c.innerHTML = '<div class="vue-zone"></div><ol class="fil"><li>' + noms.join('</li><li>') + '</li></ol>';
    var zone = c.firstChild, puces = c.lastChild.children;
    return function (i, html) {
      zone.innerHTML = '<div class="etape">' + html + '</div>';
      for (var n = 0; n < puces.length; n++) puces[n].classList.toggle('fait', n <= i);
      return zone.firstChild;
    };
  }

  function glisser(chat, html) {
    chat.insertAdjacentHTML('beforeend', html);
    var nouveau = chat.lastElementChild;
    var d = nouveau.offsetHeight + (parseFloat(getComputedStyle(chat).rowGap) || 0);
    chat.scrollTop = chat.scrollHeight;
    chat.style.transition = 'none';
    chat.style.transform = 'translateY(' + d + 'px)';
    chat.getBoundingClientRect();
    chat.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)';
    chat.style.transform = '';
  }

  function ecrireChat(vue, messages, depart) {
    if (depart === undefined) depart = 400;
    messages.forEach(function (m, i) {
      apres(depart + i * BATTEMENT, function () {
        var agent = m[0] === 'agent';
        glisser(vue.querySelector('.chat'), '<div class="tour ' + m[0] + '">' + (agent ? PICTO : '') + '<div><small>' + (agent ? T.nomBacklog : T.moi) + '</small><div class="bulle ' + m[0] + '">' + m[1] + '</div></div></div>');
      });
    });
  }

  function enteteAgent(nom, sousTitre) {
    return '<div class="t-entete a-picto">' + PICTO + '<div><b>' + nom + '</b><span>' + sousTitre + '</span></div></div>';
  }

  function ligneBacklog(l) {
    return '<div class="ado-ligne"><i></i><span class="id">' + l[0] + '</span><span class="titre">' + l[1] + '</span><em>' + l[2] + '</em></div>';
  }

  function backlog() {
    return '<div class="ado-entete"><b>Azure DevOps</b><span>' + T.sprint + '</span></div><div class="ado-liste">' + T.lignesBacklog.map(ligneBacklog).join('') + '</div>';
  }

  function ajouterStory(vue) {
    vue.querySelector('.ado-liste').insertAdjacentHTML('afterbegin', ligneBacklog([T.nouvelle[0], T.nouvelle[1], T.nouveau]));
    vue.querySelector('.ado-ligne').classList.add('pop');
  }

  function barreMac(texte) {
    return '<div class="mac-barre"><span class="mac-item">' + texte + '</span></div>';
  }

  function montrer(nom, reveler) {
    arreter();
    ecran.parentNode.dataset.scene = nom;
    var anciennes = Array.prototype.slice.call(ecran.children);
    var couche = document.createElement('div');
    couche.className = 'couche c-' + nom + (reveler ? ' revele' : '');
    ecran.appendChild(couche);
    scenes[nom](couche);
    couche.getBoundingClientRect();
    couche.classList.add('visible');
    setTimeout(function () { anciennes.forEach(function (a) { a.remove(); }); }, reveler ? 1100 : 400);
  }

  function envol(scene) {
    var p = ecran.querySelector('.nom-ecrit');
    if (calme || !p) {
      document.body.classList.remove('accueil');
      montrer(scene);
      return;
    }
    arreter();
    var curseur = p.querySelector('.curseur');
    if (curseur) curseur.remove();
    p.firstChild.textContent = NOM;
    p.querySelector('.reste').textContent = '';
    var depart = p.firstChild.getBoundingClientRect();
    var arrivee = document.querySelector('.qui h1 .n').getBoundingClientRect();
    var vol = document.createElement('div');
    vol.className = 'nom-vol';
    vol.textContent = NOM;
    vol.style.left = depart.left + 'px';
    vol.style.top = depart.top + 'px';
    vol.style.fontSize = getComputedStyle(p).fontSize;
    document.body.appendChild(vol);
    p.style.visibility = 'hidden';
    var titre = ecran.querySelector('.nom-titre');
    if (titre) titre.classList.remove('vue');
    document.body.classList.add('part');
    var fin = 'translate(' + (arrivee.left - depart.left) + 'px, ' + (arrivee.top - depart.top) + 'px) scale(' + (arrivee.width / depart.width) + ')';
    vol.animate([
      { transform: 'none', color: '#237220' },
      { transform: fin, color: '#ffffff' }
    ], { duration: 1150, easing: 'cubic-bezier(0.65, 0, 0.15, 1)', fill: 'forwards' });
    setTimeout(function () { montrer(scene, true); }, 300);
    setTimeout(function () {
      document.body.classList.remove('accueil');
      vol.remove();
    }, 1170);
  }

  var boutons = Array.prototype.slice.call(document.querySelectorAll('.titre-projet'));

  ecran.parentNode.insertAdjacentHTML('beforeend', '<div class="statut" aria-hidden="true"><span class="heure">9:41</span><span class="ile"></span><span class="icones">' +
    '<svg viewBox="0 0 18 12"><rect y="8" width="3" height="4" rx="0.8"/><rect x="5" y="5.5" width="3" height="6.5" rx="0.8"/><rect x="10" y="3" width="3" height="9" rx="0.8"/><rect x="15" width="3" height="12" rx="0.8"/></svg>' +
    '<svg viewBox="0 0 17 12"><path d="M1 4.6a10.6 10.6 0 0 1 15 0M3.6 7.2a6.9 6.9 0 0 1 9.8 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8.5" cy="10.2" r="1.5"/></svg>' +
    '<svg viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.6" fill="none" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="20" height="9" rx="2.2"/><path d="M25 4.4v4.2c0.9-0.3 1.5-1.1 1.5-2.1s-0.6-1.8-1.5-2.1Z" opacity="0.5"/></svg>' +
    '</span></div><div class="indicateur" aria-hidden="true"></div>');

  var etroit = matchMedia('(max-width: 760px)');
  var glisse = 0;
  var lacher = function () { glisse++; };
  var listeDefile = document.querySelector('.cote');
  ['wheel', 'touchstart'].forEach(function (t) { listeDefile.addEventListener(t, lacher, { passive: true }); });
  document.addEventListener('keydown', function (e) {
    if (/^(Arrow(Up|Down)|Page(Up|Down)|Home|End| )$/.test(e.key)) lacher();
  });
  var marge = 0;
  function margeBas(b) {
    var liste = listeDefile;
    var sans = liste.scrollHeight - marge - liste.clientHeight;
    var voulu = liste.scrollTop + b.getBoundingClientRect().top - liste.getBoundingClientRect().top - 10;
    var m = Math.max(0, Math.ceil(voulu - sans));
    if (m !== marge) { marge = m; liste.style.paddingBottom = m ? m + 'px' : ''; }
  }
  etroit.addEventListener('change', function () { if (!etroit.matches && marge) { marge = 0; listeDefile.style.paddingBottom = ''; } });
  function sousLiPhone(b) {
    var liste = listeDefile;
    margeBas(b);
    var depart = liste.scrollTop, debut = performance.now(), jeton = ++glisse;
    function cible() {
      var max = liste.scrollHeight - liste.clientHeight;
      return Math.max(0, Math.min(max, liste.scrollTop + b.getBoundingClientRect().top - liste.getBoundingClientRect().top - 10));
    }
    if (calme) { liste.scrollTop = cible(); return; }
    var fin = cible();
    (function pas(maintenant) {
      if (jeton !== glisse) return;
      var t = Math.min(1, (maintenant - debut) / 550), e = 1 - Math.pow(1 - t, 3);
      liste.scrollTop = depart + (fin - depart) * e;
      if (t < 1) requestAnimationFrame(pas);
      else { margeBas(b); liste.scrollTop = cible(); }
    })(debut);
  }

  function fermer(b) {
    b.setAttribute('aria-expanded', 'false');
    document.getElementById(b.getAttribute('aria-controls')).classList.remove('ouvert');
  }

  boutons.forEach(function (b) {
    b.addEventListener('click', function () {
      var ouvrir = b.getAttribute('aria-expanded') !== 'true';
      boutons.forEach(fermer);
      if (!ouvrir) return;
      b.setAttribute('aria-expanded', 'true');
      document.getElementById(b.getAttribute('aria-controls')).classList.add('ouvert');
      var sansNom = b.dataset.scene === 'accueil';
      document.body.classList.toggle('sans-nom', sansNom);
      if (document.body.classList.contains('accueil')) {
        if (sansNom) { document.body.classList.remove('accueil'); montrer('accueil'); }
        else envol(b.dataset.scene);
      } else montrer(b.dataset.scene);
      var attente = ++glisse;
      if (etroit.matches) setTimeout(function () { if (attente === glisse) sousLiPhone(b); }, 420);
    });
  });

  BELMONT.forEach(function (e) { new Image().src = racine + 'assets/img/belmont-' + e[0] + '.jpg'; });

  montrer('accueil');
})();
