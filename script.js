/**
 * Données du Quiz de Synthèse Administration Linux (75 questions)
 * Types : 'qcm' (Choix multiples) ou 'open' (Commande à taper)
 */
const rawQuizData = [
    // --- Étape 1 : Rappels & Disques ---
    { id: 1, type: 'qcm', q: "Quelles affirmations sont exactes concernant la gestion des liens sous Linux?", opt: [{ text: "Un lien symbolique devient inutilisable si la source est déplacée.", isCorrect: true }, { text: "Un lien physique peut pointer vers un répertoire.", isCorrect: false }, { text: "La commande ln -s crée un lien symbolique.", isCorrect: true }, { text: "Les liens physiques partagent le même inode.", isCorrect: true }], exp: "Le noyau interdit les liens physiques vers des répertoires pour éviter les boucles infinies." },
    { id: 2, type: 'qcm', q: "Quelle séquence permet de faire reprendre un script suspendu (Ctrl+Z) en arrière-plan?", opt: [{ text: "bg puis jobs", isCorrect: true }, { text: "fg puis &", isCorrect: false }, { text: "kill -CONT %1 puis ps", isCorrect: false }, { text: "stop puis list", isCorrect: false }], exp: "bg relance en arrière-plan et jobs vérifie l'état des tâches du shell." },
    { id: 3, type: 'qcm', q: "Extraire le 3ème champ d'un CSV (,) si le 2ème est exactement 'Paris' :", opt: [{ text: "awk -F, '$2==\"Paris\" {print $3}' fichier.csv", isCorrect: true }, { text: "grep \"Paris\" fichier.csv | cut -d, -f3", isCorrect: false }, { text: "sed -n '/Paris/p' fichier.csv | cut -c3", isCorrect: false }, { text: "awk -F: '$2==\"Paris\" {print $3}' fichier.csv", isCorrect: false }], exp: "awk est le plus robuste pour vérifier l'égalité stricte sur un champ précis." },
    { id: 4, type: 'qcm', q: "Remplacer toutes les occurrences de 'foo' par 'bar' dans vi/vim :", opt: [{ text: ":%s/foo/bar/g", isCorrect: true }, { text: ":s/foo/bar/g", isCorrect: false }, { text: "1,$s/foo/bar/g", isCorrect: true }, { text: ":g/foo/bar/s", isCorrect: false }], exp: "% et 1,$ sont équivalents pour cibler tout le fichier." },
    { id: 5, type: 'qcm', q: "Quels outils supportent la création d'une table GPT ?", opt: [{ text: "gdisk", isCorrect: true }, { text: "fdisk (versions récentes)", isCorrect: true }, { text: "parted", isCorrect: true }, { text: "mkfs.ext4", isCorrect: false }], exp: "mkfs crée le système de fichiers mais ne gère pas le partitionnement." },
    { id: 6, type: 'qcm', q: "Codes hexa fdisk (MBR) pour Linux standard et Linux swap :", opt: [{ text: "82 (Linux) et 83 (swap)", isCorrect: false }, { text: "83 (Linux) et 82 (swap)", isCorrect: true }, { text: "8e (LVM) et 82 (swap)", isCorrect: false }, { text: "fd (RAID) et 83 (swap)", isCorrect: false }], exp: "83 est le standard Linux, 82 est réservé au swap." },
    { id: 7, type: 'qcm', q: "Formater en ext4 avec le label 'DATA_TP1' à la création :", opt: [{ text: "mkfs.ext4 -L \"DATA_TP1\" /dev/sdb1", isCorrect: true }, { text: "tune2fs -L \"DATA_TP1\" /dev/sdb1", isCorrect: false }, { text: "mkfs -t ext4 -L \"DATA_TP1\" /dev/sdb1", isCorrect: true }, { text: "format ext4 --label=\"DATA_TP1\"", isCorrect: false }], exp: "tune2fs modifie le label après coup, mais ne formate pas." },
    { id: 8, type: 'qcm', q: "Erreur 'No space left' alors que df indique 50 Go libres. Cause possible :", opt: [{ text: "Disque en lecture seule", isCorrect: false }, { text: "Épuisement des inodes", isCorrect: true }, { text: "Quota utilisateur 'hard' atteint", isCorrect: true }, { text: "Partition non reconnue", isCorrect: false }], exp: "L'épuisement des inodes empêche la création de fichiers même s'il reste de la place physique." },
    { id: 9, type: 'qcm', q: "Concernant e2fsck (fsck.ext4) :", opt: [{ text: "Exécutable sur partition montée RW", isCorrect: false }, { text: "-f force la vérification si le FS est 'clean'", isCorrect: true }, { text: "Répare les partitions XFS", isCorrect: false }, { text: "Analyse inodes, blocs et métadonnées", isCorrect: true }], exp: "Ne jamais lancer fsck sur un système monté. Pour XFS, utilisez xfs_repair." },
    { id: 10, type: 'qcm', q: "Que permet tune2fs -l /dev/sdb1 ?", opt: [{ text: "Redimensionner la partition", isCorrect: false }, { text: "Afficher le nombre d'inodes", isCorrect: true }, { text: "Afficher l'UUID", isCorrect: true }, { text: "Voir le nombre de montages", isCorrect: true }], exp: "L'option -l liste les informations détaillées du superbloc." },
    { id: 11, type: 'qcm', q: "Rediriger stdout ET stderr vers log.txt :", opt: [{ text: "> log.txt 2>&1", isCorrect: true }, { text: "&> log.txt", isCorrect: true }, { text: "1> log.txt 2> log.txt", isCorrect: false }, { text: "2> log.txt 1>&2", isCorrect: false }], exp: "&> est un raccourci Bash pratique pour la redirection totale." },
    { id: 12, type: 'qcm', q: "Étapes pour activer une partition de swap /dev/sdb3 :", opt: [{ text: "Code 82 via fdisk", isCorrect: true }, { text: "mkswap /dev/sdb3", isCorrect: true }, { text: "swapon /dev/sdb3", isCorrect: true }, { text: "mkfs.xfs avant swapon", isCorrect: false }], exp: "Le swap nécessite un formatage spécifique (mkswap) et non un FS classique." },
    { id: 13, type: 'qcm', q: "Que fait sed 's/,/\\t/g' fichier ?", opt: [{ text: "Remplace la 1ère virgule par ligne", isCorrect: false }, { text: "Remplace toutes les virgules par des tabulations sur stdout", isCorrect: true }, { text: "Modifie le fichier sur disque", isCorrect: false }, { text: "Supprime les lignes sans virgules", isCorrect: false }], exp: "Sans l'option -i, sed ne modifie jamais le fichier original." },
    { id: 14, type: 'qcm', q: "Extraire les lignes 10 à 15 d'un fichier :", opt: [{ text: "head -n 15 | tail -n 6", isCorrect: true }, { text: "sed -n '10,15p'", isCorrect: true }, { text: "awk 'NR>=10 && NR<=15'", isCorrect: true }, { text: "tail -n +10 | head -n 6", isCorrect: true }], exp: "Plusieurs méthodes valides ; NR est la variable 'Number of Records' d'awk." },
    { id: 15, type: 'qcm', q: "Différences lsblk et blkid :", opt: [{ text: "lsblk utilise sysfs (virtuel)", isCorrect: true }, { text: "Seul blkid affiche les UUID", isCorrect: false }, { text: "lsblk -f affiche les UUID", isCorrect: true }, { text: "blkid nécessite root pour être complet", isCorrect: true }], exp: "lsblk est souvent préféré pour sa lisibilité, blkid pour les scripts." },

    // --- Questions Ouvertes Set 1 ---
    { id: 16, type: 'open', q: "Créez un lien symbolique 'lien_config' pointant vers /etc/ssh/sshd_config.", ans: "ln -s /etc/ssh/sshd_config lien_config", exp: "L'option -s est indispensable pour créer un lien symbolique." },
    { id: 17, type: 'open', q: "Recherchez récursivement les fichiers root avec bit SUID activé (ignorez les erreurs).", ans: "find / -user root -perm -4000 2>/dev/null", exp: "-perm -4000 cible le SUID et 2>/dev/null cache les accès refusés." },
    { id: 18, type: 'open', q: "Ajoutez via ACL le droit 'rwx' pour alice sur le fichier projet.txt.", ans: "setfacl -m u:alice:rwx projet.txt", exp: "setfacl -m (modify) complète les droits standards sans les remplacer." },
    { id: 19, type: 'open', q: "Montez l'image disque 'backup.img' dans le répertoire /mnt/disk.", ans: "mount -o loop backup.img /mnt/disk", exp: "L'option loop permet de traiter un fichier comme un périphérique bloc." },
    { id: 20, type: 'open', q: "Affichez l'espace total occupé par /var/log en format lisible (résumé uniquement).", ans: "du -sh /var/log", exp: "-s (summary) et -h (human-readable) sont les flags standards." },

    // --- Étape 2 : Montage & Droits ---
    { id: 21, type: 'qcm', q: "bob crée un fichier dans /mnt/partage (Permissions 2775, proprio root:projetA) :", opt: [{ text: "bob sera le propriétaire", isCorrect: true }, { text: "Le groupe sera projetA (via SGID)", isCorrect: true }, { text: "Le groupe sera bob", isCorrect: false }, { text: "Le fichier héritera du bit SGID", isCorrect: false }], exp: "Le SGID sur un dossier force l'héritage du groupe parent pour les nouveaux fichiers." },
    { id: 22, type: 'qcm', q: "Concernant le 'Sticky Bit' :", opt: [{ text: "Représenté par t ou T en fin de chaîne", isCorrect: true }, { text: "Empêche de supprimer le fichier d'autrui", isCorrect: true }, { text: "S'applique avec chmod +t", isCorrect: true }, { text: "Crypte les fichiers en RAM", isCorrect: false }], exp: "Protection cruciale pour les dossiers publics comme /tmp." },
    { id: 23, type: 'qcm', q: "Impact de : setfacl -m d:u:alice:rwx /mnt/data/equipe", opt: [{ text: "Alice a rwx sur les fichiers existants", isCorrect: false }, { text: "Héritage automatique pour les futurs fichiers", isCorrect: true }, { text: "Supprime les droits UGO", isCorrect: false }, { text: "Sans effet sur les fichiers créés avant", isCorrect: true }], exp: "L'identifiant d: (default) définit une politique d'héritage non rétroactive." },
    { id: 24, type: 'qcm', q: "Commandes ACL valides :", opt: [{ text: "getfacl -R pour sauvegarder", isCorrect: true }, { text: "setfacl --restore pour restaurer", isCorrect: true }, { text: "setfacl -R -b pour tout purger", isCorrect: true }, { text: "chmod -a pour désactiver", isCorrect: false }], exp: "getfacl et setfacl sont les outils standards pour gérer les ACL." },
    { id: 25, type: 'qcm', q: "Associations FHS exactes :", opt: [{ text: "/etc : Configuration globale", isCorrect: true }, { text: "/var/log : Journaux", isCorrect: true }, { text: "/opt : Logiciels tiers", isCorrect: true }, { text: "/proc : Dossiers personnels", isCorrect: false }], exp: "/proc est un FS virtuel ; les dossiers personnels sont dans /home." },
    { id: 26, type: 'qcm', q: "Rechercher fichiers root OU admin, > 50 Mo, modifiés < 7 jours :", opt: [{ text: "find / -user root -o -group admin -size +50M -mtime -7", isCorrect: false }, { text: "find / \\( -user root -o -group admin \\) -size +50M -mtime -7", isCorrect: true }, { text: "find / -size +50M -mtime -7 \\( -user root -o -group admin \\)", isCorrect: true }, { text: "find / -size +50M -mtime -7 -user root -o -group admin", isCorrect: false }], exp: "Les parenthèses sont obligatoires pour prioriser le 'OU' sur le 'ET' implicite." },
    { id: 27, type: 'qcm', q: "Différence locate et find :", opt: [{ text: "locate utilise une base indexée", isCorrect: true }, { text: "find permet de filtrer par taille/perm", isCorrect: true }, { text: "locate nécessite updatedb", isCorrect: true }, { text: "locate possède l'option -exec", isCorrect: false }], exp: "C'est find qui possède l'option -exec, pas locate." },
    { id: 28, type: 'qcm', q: "Concernant tmpfs :", opt: [{ text: "Contenu stocké en RAM/Swap", isCorrect: true }, { text: "Performances E/S supérieures au SSD", isCorrect: true }, { text: "Données persistantes à l'arrêt", isCorrect: false }, { text: "Perte immédiate au démontage", isCorrect: true }], exp: "tmpfs est un système de fichiers volatil (non persistant)." },

    // --- Étape 3 : Shell & Scripts ---
    { id: 29, type: 'qcm', q: "Variable locale PROMO=\"2025\". Lancer ./script.sh avec 'echo $PROMO' :", opt: [{ text: "Affiche 2025", isCorrect: false }, { text: "Affiche une ligne vide", isCorrect: true }, { text: "Affiche 2025 si lancé avec 'source'", isCorrect: true }, { text: "Plante avec 'unbound variable'", isCorrect: false }], exp: "Une variable locale n'est pas transmise aux enfants sauf export ou exécution via source." },
    { id: 30, type: 'qcm', q: "mkcd() { mkdir -p \"$1\" && cd \"$1\"; }. Pourquoi cette syntaxe ?", opt: [{ text: "Guillemets pour les espaces", isCorrect: true }, { text: "&& pour ne changer que si mkdir réussit", isCorrect: true }, { text: "; final obligatoire", isCorrect: false }, { text: "Identique à un alias", isCorrect: false }], exp: "Les alias ne permettent pas d'injecter des arguments au milieu d'une commande complexe." },
    { id: 31, type: 'qcm', q: "Séquences du prompt PS1=\"[\\u@\\h \\W]\\$ \" :", opt: [{ text: "\\u=User, \\h=Hôte court, \\W=Base du dossier", isCorrect: true }, { text: "\\u=UID, \\h=Heure, \\W=Chemin absolu", isCorrect: false }, { text: "\\$ affiche # pour root et $ pour normal", isCorrect: true }, { text: "\\h affiche le FQDN complet", isCorrect: false }], exp: "\\W (majuscule) affiche le dossier actuel, \\w (minuscule) le chemin complet." },
    { id: 32, type: 'qcm', q: "Vérifier que le script a exactement deux arguments :", opt: [{ text: "if [ $# -ne 2 ]", isCorrect: true }, { text: "if [ \"$2\" == \"\" ]", isCorrect: false }, { text: "(( $# != 2 ))", isCorrect: true }, { text: "if [[ $# -lt 2 ]]", isCorrect: false }], exp: "$# contient le compte des arguments positionnels fournis." },
    { id: 33, type: 'qcm', q: "Directive set -euo pipefail :", opt: [{ text: "-e arrête si une commande échoue", isCorrect: true }, { text: "-u traite variables vides comme erreur", isCorrect: true }, { text: "pipefail renvoie l'erreur du pipe", isCorrect: true }, { text: "Empêche l'usage des tubes (|)", isCorrect: false }], exp: "C'est le 'mode sécurité' standard pour blinder les scripts de production." },
    { id: 34, type: 'qcm', q: "Syntaxes de tests valides :", opt: [{ text: "[ -f \"$1\" -a -x \"$1\" ]", isCorrect: true }, { text: "[[ -d \"$1\" && -r \"$1\" ]]", isCorrect: true }, { text: "test -w \"$1\"", isCorrect: true }, { text: "if -e \"$1\"", isCorrect: false }], exp: "[[]] est plus moderne et supporte nativement && et ||." },
    { id: 35, type: 'qcm', q: "Générer archive 'backup_20250406_143000.tar.gz' :", opt: [{ text: "tar -czvf backup_$(date +%Y%m%d_%H%M%S).tar.gz", isCorrect: true }, { text: "tar -czvf backup_$(date +%Y%M%D_%h%m%s).tar.gz", isCorrect: false }, { text: "tar -czvf backup_date +%Y%m%d...", isCorrect: false }, { text: "tar -xzvf backup_$(date +%Y%m%d...", isCorrect: false }], exp: "%m est le mois, %M les minutes ; -x sert à extraire (eXtract)." },

    // --- Questions Ouvertes Set 2 ---
    { id: 36, type: 'open', q: "Affichez les 3 premiers champs (horodatage) de /var/log/syslog via awk.", ans: "awk '{print $1, $2, $3}' /var/log/syslog", exp: "Par défaut, awk utilise l'espace comme séparateur de champs." },
    { id: 37, type: 'open', q: "Rédigez le bloc 'case' complet pour $1 : 'start' (Démarrage), 'stop' (Arrêt), sinon (Usage: $0 {start|stop}).", ans: "case \"$1\" in start) echo \"Démarrage\";; stop) echo \"Arrêt\";; *) echo \"Usage: $0 {start|stop}\";; esac", exp: "N'oubliez pas les doubles points-virgules pour terminer chaque bloc d'instruction." },
    { id: 38, type: 'open', q: "Supprimez via find les archives .tar.gz de /backups/ créées il y a plus de 7 jours.", ans: "find /backups/ -name \"*.tar.gz\" -mtime +7 -delete", exp: "L'option -delete est plus directe que -exec rm {} \\;." },
    { id: 39, type: 'open', q: "Variable spéciale regroupant les arguments en chaîne unique (séparés par IFS).", ans: "$*", exp: "\"$*\" fusionne tout, alors que \"$@\" garde chaque argument distinct." },
    { id: 40, type: 'open', q: "Affichez les ports réseau en écoute (TCP/UDP) et les processus associés.", ans: "ss -tulnp", exp: "t (TCP), u (UDP), l (Listen), n (Numeric), p (Process)." },

    // --- Bonus & Commandes Systèmes ---
    { id: 41, type: 'qcm', q: "Trier inversement et compter les lignes :", opt: [{ text: "sort -r et wc -l", isCorrect: true }, { text: "sort -n et wc -w", isCorrect: false }, { text: "sort -Z et count -l", isCorrect: false }, { text: "order -r et wc -c", isCorrect: false }], exp: "sort -r (reverse) et wc -l (lines)." },
    { id: 42, type: 'qcm', q: "Commandes d'administration :", opt: [{ text: "du -sh affiche l'espace total occupé", isCorrect: true }, { text: "findmnt montre l'arborescence des montages", isCorrect: true }, { text: "repquota génère rapport utilisateur", isCorrect: true }, { text: "du -h est identique à df -h", isCorrect: false }], exp: "df regarde le Filesystem (blocs), du regarde les fichiers (taille réelle)." },
    { id: 43, type: 'qcm', q: "Compter les lignes de tous les fichiers .conf dans /etc :", opt: [{ text: "find /etc -name \"*.conf\" | xargs wc -l", isCorrect: true }, { text: "find /etc -name \"*.conf\" -exec xargs wc -l {} \\;", isCorrect: false }, { text: "xargs find /etc -name \"*.conf\" | wc -l", isCorrect: false }, { text: "find /etc -name \"*.conf\" > xargs wc -l", isCorrect: false }], exp: "xargs récupère la liste pour la passer en une fois à wc -l." },
    { id: 44, type: 'qcm', q: "Gestion entrées/boucles :", opt: [{ text: "read -p stocke la saisie dans var", isCorrect: true }, { text: "$? contient code retour (0 = succès)", isCorrect: true }, { text: "for i in {1..5} s'exécute 5 fois", isCorrect: true }, { text: "while s'exécute sur erreur", isCorrect: false }], exp: "while s'exécute tant que le code retour est 0 (vrai)." },
    { id: 45, type: 'qcm', q: "Diagnostic fonctionnel :", opt: [{ text: "xfs_repair pour XFS", isCorrect: true }, { text: "dumpe2fs pour partitions ext", isCorrect: true }, { text: "which ls pour localiser binaire", isCorrect: true }, { text: "systemctl status pour services", isCorrect: true }], exp: "Toutes ces commandes sont des outils standards de l'administrateur." },
    { id: 46, type: 'qcm', q: "Rediriger uniquement stderr vers un fichier :", opt: [{ text: "cmd > erreurs.txt", isCorrect: false }, { text: "cmd 2> erreurs.txt", isCorrect: true }, { text: "cmd 1> erreurs.txt", isCorrect: false }, { text: "cmd 2>> erreurs.txt", isCorrect: true }], exp: "Le descripteur 2 correspond à la sortie d'erreur standard." },
    { id: 47, type: 'qcm', q: "MBR et GPT :", opt: [{ text: "MBR limité à 4 partitions primaires", isCorrect: true }, { text: "GPT associé au démarrage UEFI", isCorrect: true }, { text: "MBR limite disques à 2 To", isCorrect: true }, { text: "GPT uniquement pour NVMe", isCorrect: false }], exp: "Le GPT supporte nativement plus de 128 partitions et les disques larges." },
    { id: 48, type: 'qcm', q: "Outils de partitionnement GPT :", opt: [{ text: "fdisk (versions récentes)", isCorrect: true }, { text: "gdisk", isCorrect: true }, { text: "parted", isCorrect: true }, { text: "mkfs.ext4", isCorrect: false }], exp: "mkfs crée le système de fichiers après le partitionnement." },
    { id: 49, type: 'qcm', q: "Pourquoi éviter fsck sur un FS monté ?", opt: [{ text: "Ne marche que pour le swap", isCorrect: false }, { text: "FS monté est en lecture seule", isCorrect: false }, { text: "Risque de corruption majeure", isCorrect: true }, { text: "Accès exclusif UEFI requis", isCorrect: false }], exp: "Les écritures concurrentes faussent l'analyse et corrompent les données." },
    { id: 50, type: 'qcm', q: "Avantage de l'UUID dans /etc/fstab :", opt: [{ text: "Résolution plus rapide", isCorrect: false }, { text: "Évite l'instabilité du nommage /dev/sdX", isCorrect: true }, { text: "Identifie de manière unique le FS", isCorrect: true }, { text: "/dev/sdX ne marche pas pour le swap", isCorrect: false }], exp: "Le nommage /dev/sdX peut changer selon l'ordre de détection du noyau." },
    { id: 51, type: 'qcm', q: "Hiérarchie standard FHS :", opt: [{ text: "/bin : Binaires essentiels", isCorrect: true }, { text: "/home : Configuration réseau", isCorrect: false }, { text: "/var/log : Journaux", isCorrect: true }, { text: "/proc : FS virtuel en RAM", isCorrect: true }], exp: "La configuration système globale se trouve dans /etc." },
    { id: 52, type: 'qcm', q: "Lister les processus :", opt: [{ text: "ls -p", isCorrect: false }, { text: "ps aux (instantané)", isCorrect: true }, { text: "top (dynamique)", isCorrect: true }, { text: "proc -l", isCorrect: false }], exp: "ps aux est une vue statique, top est interactive." },
    { id: 53, type: 'qcm', q: "Bit SUID appliqué à un exécutable :", opt: [{ text: "Exécution réservée au proprio", isCorrect: false }, { text: "Exécute avec privilèges du proprio", isCorrect: true }, { text: "Permet de modifier le code", isCorrect: false }, { text: "Force l'arrière-plan", isCorrect: false }], exp: "Permet par exemple de changer son mot de passe via /usr/bin/passwd." },
    { id: 54, type: 'qcm', q: "Localiser un exécutable :", opt: [{ text: "which python3", isCorrect: true }, { text: "whereis bash", isCorrect: true }, { text: "locate python3", isCorrect: true }, { text: "find -exec python3", isCorrect: false }], exp: "which cherche dans le $PATH, whereis cherche sources/manuels." },
    { id: 55, type: 'qcm', q: "Alias défini par alias ll='ls -la' :", opt: [{ text: "Uniquement session actuelle", isCorrect: true }, { text: "Disponible après reboot", isCorrect: false }, { text: "Permanent si mis dans ~/.bashrc", isCorrect: true }, { text: "S'applique à tous", isCorrect: false }], exp: "Les alias directs sont volatils (perdus à la fermeture)." },

    // --- Questions Ouvertes Set 3 ---
    { id: 56, type: 'open', q: "Listez via find les fichiers réguliers de /home/alice se terminant par .txt.", ans: "find /home/alice -type f -name \"*.txt\"", exp: "-type f force l'exclusion des répertoires." },
    { id: 57, type: 'open', q: "Ajoutez via ACL le droit 'rw' pour alice sur document.txt.", ans: "setfacl -m u:alice:rw document.txt", exp: "setfacl -m (modify) est la commande standard." },
    { id: 58, type: 'open', q: "Surveillez en temps réel les nouvelles lignes de /var/log/syslog.", ans: "tail -f /var/log/syslog", exp: "f signifie 'follow' (suivre)." },
    { id: 59, type: 'open', q: "Variable spéciale pour récupérer le nombre d'arguments passés au script.", ans: "$#", exp: "Indispensable pour vérifier la syntaxe d'appel d'un script." },
    { id: 60, type: 'open', q: "Vérifier via 'test' (ou crochets) si $rep est un répertoire existant.", ans: "[ -d \"$rep\" ]", exp: "L'option -d cible spécifiquement les répertoires (directories)." },

    // --- Final QCM Mix ---
    { id: 61, type: 'qcm', q: "Concernant la variable $? :", opt: [{ text: "Contient le PID", isCorrect: false }, { text: "Code de retour dernière commande", isCorrect: true }, { text: "0 = succès", isCorrect: true }, { text: "Réinitialisée à chaque commande", isCorrect: true }], exp: "Elle change de valeur après chaque exécution pour refléter le dernier statut." },
    { id: 62, type: 'qcm', q: "MA_VAR=\"valeur\" vs export MA_VAR=\"valeur\" :", opt: [{ text: "export rend accessible aux enfants", isCorrect: true }, { text: "export met dans ~/.bashrc", isCorrect: false }, { text: "Sans export, variable locale", isCorrect: true }, { text: "export chiffre la valeur", isCorrect: false }], exp: "L'exportation permet à un script enfant de 'voir' la variable du parent." },
    { id: 63, type: 'qcm', q: "Signification de $# et $0 :", opt: [{ text: "$# code retour, $0 PID", isCorrect: false }, { text: "$# total arguments, $0 nom script", isCorrect: true }, { text: "$# premier argument, $0 chemin", isCorrect: false }, { text: "$# identifiant terminal", isCorrect: false }], exp: "$0 est utile pour afficher les messages d'aide (Usage: $0 ...)." },
    { id: 64, type: 'qcm', q: "Tests Bash de répertoire :", opt: [{ text: "[ -f \"$rep\" ]", isCorrect: false }, { text: "[ -d \"$rep\" ]", isCorrect: true }, { text: "[[ -dir \"$rep\" ]]", isCorrect: false }, { text: "test -d \"$rep\"", isCorrect: true }], exp: "-f teste les fichiers réguliers, -d les répertoires." },
    { id: 65, type: 'qcm', q: "sed pour remplacer TOUTES les occurrences de 'erreur' par 'warning' :", opt: [{ text: "sed 's/erreur/warning/'", isCorrect: false }, { text: "sed 's/erreur/warning/g'", isCorrect: true }, { text: "sed -r '/erreur/warning/'", isCorrect: false }, { text: "sed 'erreur warning'", isCorrect: false }], exp: "Le drapeau g (global) traite toutes les occurrences de la ligne." },
    { id: 66, type: 'qcm', q: "Option 'noexec' dans /etc/fstab :", opt: [{ text: "Lecture seule", isCorrect: false }, { text: "Interdit l'exécution de binaires", isCorrect: true }, { text: "Scripts via ./ bloqués", isCorrect: true }, { text: "Indémontable", isCorrect: false }], exp: "On peut toujours lancer un script via 'bash script.sh' car c'est le binaire bash qui s'exécute." },
    { id: 67, type: 'qcm', q: "2ème partition du 1er disque NVMe :", opt: [{ text: "/dev/sdb1", isCorrect: false }, { text: "/dev/nvme0n1p2", isCorrect: true }, { text: "/dev/sda2", isCorrect: false }, { text: "/dev/nvme1p2", isCorrect: false }], exp: "Nomenclature : nvme[contrôleur]n[disque]p[partition]." },
    { id: 68, type: 'qcm', q: "Caractéristiques du standard GPT :", opt: [{ text: "Limité à 4 partitions", isCorrect: false }, { text: "Supporte > 128 partitions", isCorrect: true }, { text: "Requis pour UEFI", isCorrect: true }, { text: "Gère disques > 2 To", isCorrect: true }], exp: "Le standard MBR est celui qui est limité à 4 partitions et 2 To." },
    { id: 69, type: 'qcm', q: "Où placer un alias permanent ?", opt: [{ text: "/etc/profile", isCorrect: false }, { text: "~/.bashrc", isCorrect: true }, { text: "~/.bash_history", isCorrect: false }, { text: "~/.profile", isCorrect: false }], exp: "~/.bashrc est lu à chaque ouverture de shell interactif." },
    { id: 70, type: 'qcm', q: "Modifier paramètres FS ext4 (label, intervalle...) :", opt: [{ text: "mkfs.ext4", isCorrect: false }, { text: "tune2fs", isCorrect: true }, { text: "fsck", isCorrect: false }, { text: "e2fsck", isCorrect: false }], exp: "tune2fs ajuste les réglages du superbloc sans reformater." },

    // --- Final Open Command Set ---
    { id: 71, type: 'open', q: "Récupérez l'UUID de toutes les partitions pour fstab.", ans: "blkid", exp: "lsblk -f fonctionne également pour cette tâche." },
    { id: 72, type: 'open', q: "Recherchez une commande via mot-clé dans les descriptions 'man'.", ans: "apropos", exp: "Équivalent à 'man -k'." },
    { id: 73, type: 'open', q: "Affichez l'arborescence visuelle des points de montage.", ans: "findmnt", exp: "Outil moderne plus visuel que 'mount'." },
    { id: 74, type: 'open', q: "Modifiez les quotas de 'bob' via éditeur de texte interactif.", ans: "sudo edquota -u bob", exp: "Nécessite les droits sudo." },
    { id: 75, type: 'open', q: "Formatez /dev/sdb4 en système de fichiers VFAT.", ans: "mkfs.vfat /dev/sdb4", exp: "Utilisé pour les clés USB ou les partitions de boot EFI." }
];

class QuizApp {
    constructor(data) {
        this.questionsList = data; // Ordre séquentiel (non aléatoire)
        this.currentIndex = 0;
        this.score = 0;
        this.wrongQuestionsIds = [];
        this.isRetryMode = false;
        
        this.DOM = {
            questionTitle: document.getElementById('question-title'),
            answersForm: document.getElementById('answers-form'),
            openContainer: document.getElementById('open-answer-container'),
            openInput: document.getElementById('user-open-answer'),
            btnValidate: document.getElementById('btn-validate'),
            btnNext: document.getElementById('btn-next'),
            btnPrev: document.getElementById('btn-prev'),
            feedbackSection: document.getElementById('feedback-section'),
            feedbackTitle: document.getElementById('feedback-title'),
            feedbackText: document.getElementById('feedback-text'),
            progressBar: document.getElementById('progress-bar'),
            progressText: document.getElementById('progress-text'),
            questionSection: document.getElementById('question-section'),
            resultsSection: document.getElementById('results-section'),
            scoreDisplay: document.getElementById('score-display'),
            btnRestartAll: document.getElementById('btn-restart-all'),
            btnRestartWrong: document.getElementById('btn-restart-wrong'),
            btnClearSave: document.getElementById('btn-clear-save'),
            btnRestartPerm: document.getElementById('btn-restart-permanent')
        };

        this.initEventListeners();
        this.restoreState();
    }

    restoreState() {
        const saved = JSON.parse(localStorage.getItem('linuxSynthesisState'));
        if (saved && !this.isRetryMode) {
            this.currentIndex = saved.currentIndex;
            this.score = saved.score;
            this.wrongQuestionsIds = saved.wrongQuestionsIds;
        }
        this.loadQuestion();
    }

    loadQuestion() {
        if (this.currentIndex >= this.questionsList.length) {
            this.showResults();
            return;
        }

        const currentQ = this.questionsList[this.currentIndex];
        this.DOM.questionTitle.textContent = `Q${this.currentIndex + 1}. ${currentQ.q}`;
        this.DOM.feedbackSection.classList.add('hidden');
        this.DOM.btnValidate.disabled = true;
        this.DOM.btnValidate.classList.remove('hidden');
        this.DOM.btnNext.classList.add('hidden');

        // Gestion bouton précédent
        this.DOM.btnPrev.classList.toggle('hidden', this.currentIndex === 0 || this.isRetryMode);

        if (currentQ.type === 'qcm') {
            this.DOM.answersForm.classList.remove('hidden');
            this.DOM.openContainer.classList.add('hidden');
            this.renderQCM(currentQ.opt);
        } else {
            this.DOM.answersForm.classList.add('hidden');
            this.DOM.openContainer.classList.remove('hidden');
            this.DOM.openInput.value = '';
            this.DOM.openInput.disabled = false;
            this.DOM.openInput.parentElement.className = 'terminal-input-wrapper';
        }
        this.updateProgress();
    }

    renderQCM(options) {
        this.DOM.answersForm.innerHTML = '';
        // Shuffler les options pour le QCM uniquement
        const shuffled = [...options].sort(() => Math.random() - 0.5);
        shuffled.forEach(opt => {
            const label = document.createElement('label');
            label.className = 'answer-label';
            label.innerHTML = `<input type="checkbox" data-correct="${opt.isCorrect}"> <span>${opt.text}</span>`;
            label.querySelector('input').addEventListener('change', () => {
                this.DOM.btnValidate.disabled = !this.DOM.answersForm.querySelector('input:checked');
            });
            this.DOM.answersForm.appendChild(label);
        });
    }

    validateAnswer() {
        const currentQ = this.questionsList[this.currentIndex];
        let isCorrect = false;

        if (currentQ.type === 'qcm') {
            isCorrect = this.validateQCM();
        } else {
            isCorrect = this.validateOpen(currentQ.ans);
        }

        if (isCorrect) {
            this.score++;
            this.showFeedback(true, "Correct !", currentQ.exp);
        } else {
            if (!this.wrongQuestionsIds.includes(currentQ.id)) this.wrongQuestionsIds.push(currentQ.id);
            let message = currentQ.exp;
            if (currentQ.type === 'open') {
                message = `La bonne réponse était : <strong>${currentQ.ans}</strong><br><br>${currentQ.exp}`;
            }
            this.showFeedback(false, "Incorrect", message);
        }

        this.DOM.btnValidate.classList.add('hidden');
        this.DOM.btnNext.classList.remove('hidden');
        this.DOM.btnPrev.classList.add('hidden');
        if (!this.isRetryMode) this.saveProgress();
    }

    validateQCM() {
        const inputs = this.DOM.answersForm.querySelectorAll('input');
        let allGood = true;
        inputs.forEach(input => {
            const isCorrect = input.dataset.correct === 'true';
            const isChecked = input.checked;
            const parent = input.parentElement;
            parent.classList.add('disabled');
            if (isCorrect) {
                parent.classList.add('correct');
                if (!isChecked) allGood = false;
            } else if (isChecked) {
                parent.classList.add('wrong');
                allGood = false;
            }
        });
        return allGood;
    }

    validateOpen(correctAnswer) {
        const userVal = this.DOM.openInput.value.trim().toLowerCase();
        const isCorrect = userVal === correctAnswer.toLowerCase();
        this.DOM.openInput.disabled = true;
        this.DOM.openInput.parentElement.classList.add(isCorrect ? 'correct-input' : 'wrong-input');
        return isCorrect;
    }

    showFeedback(isSuccess, title, content) {
        this.DOM.feedbackSection.className = `feedback ${isSuccess ? 'success' : 'error'}`;
        this.DOM.feedbackTitle.innerHTML = `<strong>${title}</strong>`;
        this.DOM.feedbackText.innerHTML = content;
        this.DOM.feedbackSection.classList.remove('hidden');
    }

    nextQuestion() {
        this.currentIndex++;
        this.loadQuestion();
    }

    prevQuestion() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.loadQuestion();
        }
    }

    updateProgress() {
        const pct = (this.currentIndex / this.questionsList.length) * 100;
        this.DOM.progressBar.style.width = `${pct}%`;
        this.DOM.progressText.textContent = `Question ${this.currentIndex + 1} / ${this.questionsList.length}`;
    }

    showResults() {
        this.DOM.questionSection.classList.add('hidden');
        this.DOM.feedbackSection.classList.add('hidden');
        this.DOM.resultsSection.classList.remove('hidden');
        const percentage = Math.round((this.score / this.questionsList.length) * 100);
        this.DOM.scoreDisplay.textContent = `${this.score} / ${this.questionsList.length} (${percentage}%)`;
        this.DOM.btnRestartWrong.classList.toggle('hidden', this.wrongQuestionsIds.length === 0);
        if (!this.isRetryMode) localStorage.removeItem('linuxSynthesisState');
    }

    saveProgress() {
        localStorage.setItem('linuxSynthesisState', JSON.stringify({
            currentIndex: this.currentIndex,
            score: this.score,
            wrongQuestionsIds: this.wrongQuestionsIds
        }));
    }

    initEventListeners() {
        this.DOM.btnValidate.addEventListener('click', () => this.validateAnswer());
        this.DOM.btnNext.addEventListener('click', () => this.nextQuestion());
        this.DOM.btnPrev.addEventListener('click', () => this.prevQuestion());
        this.DOM.openInput.addEventListener('input', () => {
            this.DOM.btnValidate.disabled = this.DOM.openInput.value.trim().length === 0;
        });
        this.DOM.btnRestartPerm.addEventListener('click', () => {
            if (confirm("Réinitialiser et recommencer tout le quiz ?")) {
                localStorage.removeItem('linuxSynthesisState');
                location.reload();
            }
        });
        this.DOM.btnRestartAll.addEventListener('click', () => {
            this.isRetryMode = false;
            this.currentIndex = 0;
            this.score = 0;
            this.questionsList = rawQuizData;
            this.loadQuestion();
        });
        this.DOM.btnRestartWrong.addEventListener('click', () => {
            const failed = rawQuizData.filter(q => this.wrongQuestionsIds.includes(q.id));
            this.questionsList = failed;
            this.isRetryMode = true;
            this.currentIndex = 0;
            this.score = 0;
            this.loadQuestion();
        });
        this.DOM.btnClearSave.addEventListener('click', () => {
            if(confirm("Effacer définitivement votre sauvegarde ?")) {
                localStorage.removeItem('linuxSynthesisState');
                location.reload();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => new QuizApp(rawQuizData));