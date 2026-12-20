/* Zerbaib portfolio — language & theme switching.
   English text lives in index.html; French translations live below. */
(function () {
    'use strict';

    var FR = {
        'net.isoTitle': 'Images Debian',
        'net.selfhostedTitle': 'Auto-hébergement',
        'net.nasTitle': 'Stockage',
        'net.ipaTitle': 'Identité &amp; Git',
        'net.monitorTitle': 'Supervision',
        'hero.stat4': 'projets phares',
        'hero.contact': 'Me contacter',
        'hero.role': 'Développeur · Administrateur systèmes &amp; réseaux',
        'hero.eyebrow': 'Portfolio · Depuis 2019',
        'nav.projects': 'Projets',
        'nav.network': 'Infrastructure',
        'nav.skills': 'Compétences',
        'nav.contact': 'Contact',

        'hero.tagline': '<span class="accent">Développeur</span> Python, expert en bots Discord et passionné de <span class="accent">réseau &amp; serveurs</span>.',
        'hero.lead': 'Développeur français qui aime construire de A à Z : des librairies Python et des outils en Rust jusqu’aux routeurs, aux hyperviseurs et à Liberanet, le système autonome que j’ai cofondé sur DN42.',
        'hero.cta': 'Découvrir mes travaux',
        'nf.role': 'Développeur Python',
        'nf.focus': 'Bots Discord · réseau &amp; serveurs',
        'hero.stat1': 'ans de développement',
        'hero.stat2': 'Liberanet sur DN42',
        'hero.stat3': 'basé en France',

        'projects.title': 'Projets phares',
        'projects.sub': 'Les projets dont je suis le plus fier.',
        'projects.flagship': 'Projet phare',
        'projects.others': 'Autres projets',
        'common.repo': 'Voir le dépôt',
        'common.discord': 'Rejoindre le Discord',

        'status.discontinued': 'Arrêté',
        'status.closed': 'Fermée',
        'volta.notice': 'L’application Volta a fermé : son API et cette librairie ne fonctionnent plus. Le code reste en ligne en archive.',
        'volta.desc': 'C’était la librairie Python officielle de l’API publique de Volta Music : un client léger avec une interface claire <code>client.get</code> / <code>post</code> / <code>put</code> / <code>delete</code> pour gérer sa bibliothèque, ses playlists et le catalogue global.',
        'volta.f1': 'Gestion automatique du token : récupération, rafraîchissement et sauvegarde sur disque',
        'volta.f2': 'Nouvelle tentative silencieuse sur une 401 et thread de rafraîchissement en arrière-plan',
        'volta.f3': 'Exceptions typées (NotFoundError, RateLimitError…)',
        'volta.f4': 'Context manager pour un arrêt propre, helpers de recherche côté client',

        'rosbox.private': 'Code source fermé',
        'rack.desc': 'Un gestionnaire de connexions SSH pour mes serveurs, routeurs et switchs, en interface terminal et en application de bureau. Hôtes, identifiants et clés sont stockés dans une base MariaDB chiffrée côté client : je retrouve tout mon parc depuis n’importe quel poste.',
        'rack.f1': 'Client SSH intégré en onglets, vue divisée, transferts SFTP et vérification des empreintes',
        'rack.f2': 'Coffre chiffré (Argon2id + XChaCha20-Poly1305) et sauvegardes chiffrées',
        'rack.f3': 'Métriques sans agent pour Linux, Proxmox et RouterOS, vue d’ensemble en direct avec <code>rl status</code> façon <code>top</code>, commandes lancées sur plusieurs machines à la fois',
        'rack.f4': 'Tunnel WireGuard intégré en option, import depuis ~/.ssh/config et mRemoteNG, paquets Linux et Windows et dépôt APT signé',
        'rack.download': 'Télécharger',
        'rosbox.desc': 'Un client de bureau pour MikroTik RouterOS v7 qui reprend le look et les sensations du Winbox 3 classique de l’époque Windows 95. Écrit en C à partir de zéro : chaque pixel est dessiné à la main, sans bibliothèque de widgets.',
        'rosbox.f1': 'Parle lui-même le protocole Winbox (TCP 8291) : authentification EC-SRP5 et messages M2 chiffrés',
        'rosbox.f2': 'Découverte des voisins (MNDP), connexion par adresse MAC et console MAC-Telnet',
        'rosbox.f3': 'Toute l’arborescence des menus Winbox, fenêtres MDI déplaçables, liste des interfaces en arbre, graphe de trafic en direct et Torch',
        'rosbox.f4': 'Versions Linux et Windows prêtes à l’emploi, qui se mettent à jour en un clic',
        'rosbox.download': 'Télécharger RosBox',
        'rosbox.page': 'Page de téléchargement',

        'mk8.desc': 'Un classement communautaire des contre-la-montre de Mario Kart 8 Deluxe, avec les records du monde et les classements en 150cc et 200cc sur les 96 circuits.',
        'mk8.f1': 'Les joueurs soumettent leurs meilleurs temps, chacun est vérifié par des modérateurs',
        'mk8.f2': 'Classements par circuit, joueur, pays et région',
        'mk8.f3': 'Système de points pour classer les joueurs sur l’ensemble des circuits',
        'mk8.f4': 'Comptes joueurs et une communauté Discord',
        'common.visit': 'Voir le site',
        'other.live': 'En ligne',
        'other.lg': 'Association loi 1901 fondée par quatre étudiants en informatique pour rendre l’informatique simple et accessible. L’association a depuis fermé.',

        'network.title': 'Réseau &amp; serveurs',
        'network.sub': 'Au-delà du code, je monte et j’administre ma propre infrastructure.',
        'dn42.title': 'Liberanet, l’AS que j’ai cofondé sur DN42',
        'dn42.desc': 'DN42 est un réseau décentralisé géré par des passionnés qui reproduit les technologies d’Internet : BGP, systèmes autonomes, allocations IP, DNS et registre. J’y ai cofondé Liberanet (AS4242421323) : nous gérons notre propre espace d’adressage, établissons des sessions de peering avec d’autres opérateurs et routons le trafic en BGP — exactement comme un FAI, à l’échelle de chez moi.',
        'net.mikrotik': 'Configuration RouterOS : routage, pare-feu, NAT, VLANs et sessions BGP.',
        'net.cisco': 'Switchs et routeurs Cisco IOS : VLANs, trunks, routage et administration en CLI.',
        'net.proxmox': 'Cluster Proxmox VE de trois nœuds : VMs, conteneurs LXC, stockage, sauvegardes et automatisation via l’API Proxmox.',
        'net.dns': 'Cluster DNS Technitium : serveurs faisant autorité pour mes domaines avec DNSSEC, résolveurs récursifs sans logs, zones internes.',
        'net.proxy': 'Reverse proxies (Zoraxy, Nginx) qui centralisent les certificats Let’s Encrypt et exposent mes services en HTTPS.',
        'net.vpn': 'VPN WireGuard (wg-easy, RouterOS) en split tunnel, et tunnels entre sites.',
        'net.monitor': 'Supervision avec Zabbix et Grafana, et une page de statut publique.',
        'net.ipa': 'FreeIPA (LDAP + Kerberos) sous AlmaLinux et serveur git Gitolite, pour un lab façon 42 à la maison.',
        'net.nas': 'NAS sous OpenMediaVault : partages SMB et agrégation de liens LACP.',
        'net.selfhosted': 'Services auto-hébergés : Jellyfin, serveur mail, Coder (environnements de dev en ligne).',
        'net.iso': 'Images Debian sur mesure construites avec debootstrap, pour déployer des serveurs préconfigurés.',
        'net.routingTitle': 'Routage BGP',
        'net.routing': 'Système autonome, peering, préfixes et annonces de routes sur DN42.',

        'skills.title': 'Compétences',
        'skills.sub': 'Les langages, systèmes et outils que j’utilise au quotidien.',
        'skills.lang': 'Langages',
        'skills.os': 'Systèmes d’exploitation',
        'skills.tools': 'Outils, serveurs &amp; bases de données',
        'skills.libs': 'Librairies Python',
        'skills.learning': 'En cours d’apprentissage',
        'skills.frameworks': 'Frameworks &amp; librairies',
        'skills.hardware': 'Matériel',
        'skills.crates': 'Crates Rust',
        'skills.npm': 'Paquets Node.js',
        'lib.aiohttp': 'HTTP asynchrone pour les bots et les clients d’API.',
        'lib.dactyl': 'API du panel Pterodactyl, pour gérer des serveurs de jeu depuis Discord.',
        'lib.revolt': 'Bots pour la plateforme de chat Revolt.',
        'lib.pygame': 'Jeux 2D (Tetris, Snake…).',
        'lib.pytest': 'Suites de tests pour mes librairies (Volta.py).',
        'lib.django': 'Applis web avec base de données et admin (suivi de patrimoine).',
        'lib.dotenv': 'Configuration et secrets via des fichiers .env.',
        'crate.tokio': 'Runtime asynchrone pour le réseau et les tâches en parallèle.',
        'crate.russh': 'Client SSH intégré et transferts SFTP.',
        'crate.sqlx': 'Accès MariaDB avec migrations.',
        'crate.ratatui': 'Interfaces en terminal.',
        'crate.tauri': 'Application de bureau avec une interface web (xterm.js).',
        'crate.crypto': 'Chiffrement côté client du coffre.',
        'crate.wg': 'Tunnel WireGuard en espace utilisateur, sans root.',
        'npm.express': 'Serveurs web et API REST.',
        'npm.discordjs': 'Bot Discord pour valider les temps soumis.',
        'npm.sqlite': 'Base de données SQLite embarquée.',
        'npm.ssh': 'Terminal SSH dans le navigateur via WebSocket.',
        'npm.chart': 'Graphiques de supervision.',
        'npm.upload': 'Envoi de fichiers et traitement d’images.',
        'lib.disnake': 'Bots Discord : slash commands, cogs, événements, embeds, views.',
        'lib.requests': 'Clients HTTP et wrappers d’API REST (Volta.py).',
        'lib.mysql': 'Accès MariaDB / MySQL depuis mes bots.',
        'lib.pillow': 'Génération et manipulation d’images (cartes de rang…).',
        'lib.tabulate': 'Tableaux texte propres pour les logs et les réponses du bot.',
        'lib.tk': 'Applications de bureau avec interface graphique.',

        'contact.title': 'Discutons',
        'contact.sub': 'Un projet, un bot, un peering sur DN42 ? Contactez-moi !',
        'footer.legal': 'Ce site est hébergé sur GitHub Pages et respecte les lois européennes et américaines.'
    };

    var root = document.documentElement;
    var nodes = document.querySelectorAll('[data-i18n],[data-i18n-html]');
    var EN = {};
    nodes.forEach(function (el) {
        var key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
        if (!(key in EN)) EN[key] = el.innerHTML;
    });

    function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
    function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

    /* ---------- Language ---------- */
    function setLang(lang) {
        var dict = lang === 'fr' ? FR : EN;
        nodes.forEach(function (el) {
            var key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
            if (dict[key] != null) el.innerHTML = dict[key];
        });
        root.lang = lang;
        document.getElementById('lang-label').textContent = lang === 'fr' ? 'EN' : 'FR';
        document.getElementById('lang-toggle').setAttribute('aria-label',
            lang === 'fr' ? 'Switch to English' : 'Passer en français');
        store('lang', lang);
    }

    var params = new URLSearchParams(location.search);
    var initial = params.get('lang') || read('lang') ||
        ((navigator.language || 'en').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
    setLang(initial === 'fr' ? 'fr' : 'en');

    document.getElementById('lang-toggle').addEventListener('click', function () {
        setLang(root.lang === 'fr' ? 'en' : 'fr');
    });

    /* ---------- Theme ---------- */
    document.getElementById('theme-toggle').addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        store('theme', next);
    });

    /* ---------- Navigation: highlight the current section ---------- */
    var links = document.querySelectorAll('#nav-links a');
    var targets = [];
    links.forEach(function (a) {
        var el = document.getElementById(a.getAttribute('href').slice(1));
        if (el) targets.push({ link: a, el: el });
    });
    function onScroll() {
        var y = window.scrollY + window.innerHeight * 0.3;
        var current = null;
        targets.forEach(function (t) { if (t.el.offsetTop <= y) current = t; });
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = targets[targets.length - 1];
        links.forEach(function (a) { a.classList.toggle('active', !!current && a === current.link); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu ---------- */
    var menu = document.getElementById('nav-links');
    var menuBtn = document.getElementById('menu-toggle');
    menuBtn.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
    });
})();
