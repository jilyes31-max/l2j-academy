/* L2J Academy — contenu des neuf matieres.
   Genere pour Ilyes (Terminale Bac Pro AGORA), relu matiere par matiere.
   Structure : matiere > chapitres > fiche, notions, flashcards, quiz.
   Les identifiants de chapitre sont derives de l'index : matiere + ':' + index,
   il n'y a donc aucun doublon possible dans une matiere. */

export const MATIERES = [
 {
  "id": "anglais",
  "nom": "Anglais",
  "sigle": "EN",
  "sousTitre": "LVA · épreuve écrite et orale",
  "desc": "Se présenter, écrire un e-mail, comprendre un document professionnel.",
  "priorite": true,
  "chapitres": [
   {
    "titre": "Se présenter et parler de son stage",
    "resume": "Pour parler de toi et d’un stage, prépare des phrases simples sur ta formation, tes qualités, tes tâches et ce que tu as appris. Le present perfect se forme avec have ou has suivi du participe passé : « I have worked in an office » (J’ai travaillé dans un bureau). Il relie une expérience passée au présent et s’emploie souvent sans date précise. Avec une date terminée, utilise plutôt le past simple : « I worked there last week » (J’y ai travaillé la semaine dernière). Pour poser une question au present perfect, place have ou has avant le sujet : « Have you used this software? » (As-tu utilisé ce logiciel ?). À l’évaluation, entraîne-toi à comprendre des questions, répondre complètement et présenter brièvement ton expérience.",
    "notions": [
     {
      "definition": "Temps formé avec have ou has suivi du participe passé. Il présente une expérience ou un bilan passé lié au présent, souvent sans date précise.",
      "terme": "Present perfect (présent perfect)"
     },
     {
      "definition": "Forme du verbe utilisée après have ou has, par exemple worked dans « I have worked » (J’ai travaillé).",
      "terme": "Past participle (participe passé)"
     },
     {
      "definition": "Dans une question au present perfect, have ou has se place avant le sujet : « Have you worked? » (As-tu travaillé ?).",
      "terme": "Question form (forme interrogative)"
     },
     {
      "definition": "Expérience professionnelle courte réalisée dans une entreprise ou une organisation ; en anglais, on dit « work placement » (stage).",
      "terme": "Work placement (stage)"
     },
     {
      "definition": "Temps utilisé pour une action passée terminée à un moment indiqué, par exemple « I worked there last week » (J’y ai travaillé la semaine dernière).",
      "terme": "Past simple (prétérit)"
     }
    ],
    "flashcards": [
     {
      "recto": "Comment dire : « Je suis élève en formation professionnelle dans l’administration et je cherche un stage. » ?",
      "verso": "I am a vocational student in office administration, and I am looking for a work placement. (Je suis élève en formation professionnelle dans l’administration et je cherche un stage.)"
     },
     {
      "recto": "Comment demander : « Quelles tâches as-tu effectuées pendant ton stage ? » ?",
      "verso": "What tasks did you do during your work placement? (Quelles tâches as-tu effectuées pendant ton stage ?)"
     },
     {
      "recto": "Comment demander si une personne a déjà utilisé un logiciel ?",
      "verso": "Have you ever used this software? (As-tu déjà utilisé ce logiciel ?)"
     },
     {
      "recto": "Comment dire : « J’ai appris à accueillir les visiteurs. » ?",
      "verso": "I have learned how to welcome visitors. (J’ai appris à accueillir les visiteurs.)"
     },
     {
      "recto": "Quelle est la structure d’une question au present perfect ?",
      "verso": "Have/Has + subject + past participle? (Have/Has + sujet + participe passé ?) Exemple : « Have you worked here? » (As-tu travaillé ici ?)"
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "Avec le sujet « I », le present perfect se forme avec have suivi du participe passé worked.",
      "options": [
       "I have worked in an office. (J’ai travaillé dans un bureau.)",
       "I has worked in an office. (J’ai travaillé dans un bureau.)",
       "I have work in an office. (J’ai travaillé dans un bureau.)",
       "I working in an office. (Je travaille dans un bureau.)"
      ],
      "question": "Quelle phrase est correctement formée au present perfect ?"
     },
     {
      "bonne": 2,
      "explication": "Dans une question au present perfect, have se place avant le sujet you.",
      "options": [
       "You have used this software? (Tu as utilisé ce logiciel ?)",
       "Have you used this software? (As-tu utilisé ce logiciel ?)",
       "Has you used this software? (As-tu utilisé ce logiciel ?)",
       "Did you have used this software? (As-tu utilisé ce logiciel ?)"
      ],
      "question": "Quelle phrase demande correctement si une personne a utilisé un logiciel ?"
     },
     {
      "bonne": 3,
      "explication": "La date terminée last week (la semaine dernière) appelle le past simple : worked.",
      "options": [
       "I have worked there last week. (J’y ai travaillé la semaine dernière.)",
       "I has worked there last week. (J’y ai travaillé la semaine dernière.)",
       "I worked there last week. (J’y ai travaillé la semaine dernière.)",
       "I work there last week. (J’y ai travaillé la semaine dernière.)"
      ],
      "question": "Quelle phrase convient pour parler d’un stage effectué la semaine dernière ?"
     },
     {
      "bonne": 1,
      "explication": "Ever (déjà) s’emploie couramment dans une question au present perfect sur une expérience de vie.",
      "options": [
       "Have you ever answered the phone at work? (As-tu déjà répondu au téléphone au travail ?)",
       "Did you ever answered the phone at work? (As-tu déjà répondu au téléphone au travail ?)",
       "Has you ever answer the phone at work? (As-tu déjà répondu au téléphone au travail ?)",
       "You have ever answer the phone at work? (As-tu déjà répondu au téléphone au travail ?)"
      ],
      "question": "Quelle question porte correctement sur une expérience passée sans date précise ?"
     },
     {
      "bonne": 3,
      "explication": "Avec le sujet I, la forme correcte est have learned, suivie de how to et d’un verbe à l’infinitif.",
      "options": [
       "I has learned welcome visitors. (J’ai appris à accueillir les visiteurs.)",
       "I have learn how to welcome visitors. (J’ai appris à accueillir les visiteurs.)",
       "I learned how welcome visitors. (J’ai appris à accueillir les visiteurs.)",
       "I have learned how to welcome visitors. (J’ai appris à accueillir les visiteurs.)"
      ],
      "question": "Quelle phrase dit correctement : « J’ai appris à accueillir les visiteurs. » ?"
     }
    ]
   },
   {
    "titre": "Le monde professionnel : e-mails, appels et rendez-vous",
    "resume": "Dans un contexte professionnel, choisis une formule polie et un message court, clair et organisé. Dans un e-mail, indique un objet précis, salue le destinataire, explique ta demande, puis termine par une formule de politesse et ton nom. « I am writing to confirm our meeting » (Je vous écris pour confirmer notre rendez-vous) est une formule utile. Au téléphone, salue, donne ton nom, demande à parler à la bonne personne et note les informations importantes. Pour proposer un rendez-vous, tu peux demander « Are you available on Tuesday? » (Êtes-vous disponible mardi ?) puis répéter la date et l’heure pour vérifier. À l’évaluation, les activités peuvent évaluer la compréhension d’un échange et la rédaction ou la réponse à un message adapté au destinataire.",
    "notions": [
     {
      "definition": "Ligne courte qui annonce le sujet du message, par exemple « Meeting confirmation » (confirmation de réunion).",
      "terme": "Subject line (objet du message)"
     },
     {
      "definition": "Formule d’ouverture adaptée au destinataire, par exemple « Dear Mr Lee » (Monsieur Lee,) dans un e-mail formel.",
      "terme": "Greeting (formule d’appel)"
     },
     {
      "definition": "Formule qui exprime une demande de façon respectueuse : « Could you send the file? » (Pourriez-vous envoyer le fichier ?).",
      "terme": "Polite request (demande polie)"
     },
     {
      "definition": "Échange pour convenir d’un jour et d’une heure ; « appointment » signifie rendez-vous.",
      "terme": "Appointment (rendez-vous)"
     },
     {
      "definition": "Fin courtoise d’un e-mail formel, par exemple « Kind regards » (Cordialement).",
      "terme": "Closing (formule de fin)"
     }
    ],
    "flashcards": [
     {
      "recto": "Comment écrire l’objet d’un e-mail pour confirmer une réunion vendredi ?",
      "verso": "Subject: Meeting confirmation for Friday (Objet : Confirmation de la réunion de vendredi)"
     },
     {
      "recto": "Comment commencer poliment un e-mail à une personne dont on connaît le nom ?",
      "verso": "Dear Ms Brown, (Madame Brown,)"
     },
     {
      "recto": "Comment dire : « Je vous écris pour confirmer notre rendez-vous. » ?",
      "verso": "I am writing to confirm our meeting. (Je vous écris pour confirmer notre rendez-vous.)"
     },
     {
      "recto": "Comment demander poliment si une personne est disponible mardi ?",
      "verso": "Are you available on Tuesday? (Êtes-vous disponible mardi ?)"
     },
     {
      "recto": "Comment dire au téléphone : « Pourriez-vous répéter, s’il vous plaît ? » ?",
      "verso": "Could you repeat that, please? (Pourriez-vous répéter, s’il vous plaît ?)"
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "Un objet bref et précis permet au destinataire de comprendre immédiatement le sujet de l’e-mail.",
      "options": [
       "Hello, how are you? (Bonjour, comment allez-vous ?)",
       "Subject: Meeting confirmation (Objet : Confirmation de réunion)",
       "I am very happy today. (Je suis très heureux aujourd’hui.)",
       "See you soon! (À bientôt !)"
      ],
      "question": "Quel objet convient le mieux à un e-mail professionnel qui confirme une réunion ?"
     },
     {
      "bonne": 3,
      "explication": "Could you... est une façon polie de demander à quelqu’un d’envoyer un document.",
      "options": [
       "Send the document now. (Envoyez le document maintenant.)",
       "You sending the document? (Vous envoyez le document ?)",
       "I send document yesterday. (J’envoie le document hier.)",
       "Could you send me the document, please? (Pourriez-vous m’envoyer le document, s’il vous plaît ?)"
      ],
      "question": "Quelle phrase formule une demande professionnelle et polie ?"
     },
     {
      "bonne": 1,
      "explication": "« Could you repeat that, please? » est une formule adaptée pour demander de répéter une information au téléphone.",
      "options": [
       "Could you repeat that, please? (Pourriez-vous répéter, s’il vous plaît ?)",
       "Close the door now. (Fermez la porte maintenant.)",
       "I am writing to you. (Je vous écris.)",
       "Where is my invoice? (Où est ma facture ?)"
      ],
      "question": "Quelle phrase peut-on utiliser si l’on n’a pas bien entendu au téléphone ?"
     },
     {
      "bonne": 3,
      "explication": "La question demande clairement si l’interlocuteur est disponible mardi pour fixer un rendez-vous.",
      "options": [
       "I am available Tuesday. (Je suis disponible mardi.)",
       "The meeting was yesterday. (La réunion était hier.)",
       "Are you available on Tuesday? (Êtes-vous disponible mardi ?)",
       "Please find the invoice. (Veuillez trouver la facture.)"
      ],
      "question": "Quelle phrase permet de vérifier si une personne est disponible mardi ?"
     },
     {
      "bonne": 2,
      "explication": "« Kind regards » est une formule de fin courtoise adaptée à un e-mail professionnel.",
      "options": [
       "Good morning. (Bonjour.)",
       "Kind regards, (Cordialement,)",
       "What is your name? (Comment vous appelez-vous ?)",
       "At 10 o’clock. (À 10 heures.)"
      ],
      "question": "Quelle formule convient pour terminer un e-mail professionnel ?"
     }
    ]
   },
   {
    "titre": "Lire un document professionnel : facture, planning et notice",
    "resume": "Un document professionnel se lit en repérant d’abord son type, son objectif et les informations utiles. Sur une facture, vérifie le nom, les quantités, les prix, le total et la date limite de paiement (« due date »). Sur un planning, repère les jours, les horaires et les tâches. Une notice donne des consignes : « Keep the door closed » signifie « Gardez la porte fermée ». En anglais, les dates peuvent varier selon le pays : « 4 March » écrit le mois en toutes lettres et évite l’ambiguïté. Lis les nombres avec attention : le point marque souvent les décimales, comme dans « £12.50 » (12 livres et 50 pence). À l’évaluation, entraîne-toi à sélectionner les informations exactes et à expliquer une consigne simple.",
    "notions": [
     {
      "definition": "Document qui indique les produits ou services vendus, les quantités, les prix et le montant à payer ; « invoice » signifie facture.",
      "terme": "Invoice (facture)"
     },
     {
      "definition": "Date à laquelle un paiement doit être effectué au plus tard ; « payment due date » signifie date limite de paiement.",
      "terme": "Due date (date limite)"
     },
     {
      "definition": "Tableau ou document qui indique les jours, les heures et les activités prévues ; « schedule » signifie planning.",
      "terme": "Schedule (planning)"
     },
     {
      "definition": "Document qui explique comment utiliser un produit ou donne des informations ou des consignes ; « instructions » signifie consignes.",
      "terme": "Instructions (consignes)"
     },
     {
      "definition": "Dans un nombre comme 12.50, le point sépare les unités des décimales en anglais : 12 livres et 50 pence s’écrit « £12.50 ».",
      "terme": "Decimal point (point décimal)"
     }
    ],
    "flashcards": [
     {
      "recto": "Que signifie « invoice » ?",
      "verso": "Invoice (facture)."
     },
     {
      "recto": "Comment comprendre « payment due date » sur une facture ?",
      "verso": "Payment due date (date limite de paiement)."
     },
     {
      "recto": "Comment dire « de 9 h 30 à midi » sur un planning ?",
      "verso": "From 9:30 a.m. to 12:00 p.m. (De 9 h 30 à midi.)"
     },
     {
      "recto": "Comment lire la date « 4 March » ?",
      "verso": "The fourth of March (le 4 mars). Écrire le mois en toutes lettres évite de confondre les formats de date."
     },
     {
      "recto": "Que signifie la consigne « Keep the door closed » ?",
      "verso": "Keep the door closed. (Gardez la porte fermée.)"
     }
    ],
    "quiz": [
     {
      "bonne": 3,
      "explication": "£125.50 correspond à 125 livres et 50 pence ; le point sépare les livres des pence.",
      "options": [
       "One hundred and twenty-five pounds and five pence. (Cent vingt-cinq livres et cinq pence.)",
       "One hundred and five pounds and twenty-five pence. (Cent cinq livres et vingt-cinq pence.)",
       "One hundred and twenty-five pounds and fifty pence. (Cent vingt-cinq livres et cinquante pence.)",
       "Twelve pounds and fifty pence. (Douze livres et cinquante pence.)"
      ],
      "question": "Sur une facture, que signifie « £125.50 » ?"
     },
     {
      "bonne": 1,
      "explication": "A.m. indique une heure du matin ou de la matinée : 9:30 a.m. correspond à 9 h 30.",
      "options": [
       "The meeting starts at 9:30 a.m. (La réunion commence à 9 h 30.)",
       "The meeting starts at 9:30 p.m. (La réunion commence à 21 h 30.)",
       "The meeting starts at 12:30 p.m. (La réunion commence à 12 h 30.)",
       "The meeting starts at 9:03 a.m. (La réunion commence à 9 h 03.)"
      ],
      "question": "Quelle phrase indique que la réunion commence à 9 h 30 du matin ?"
     },
     {
      "bonne": 3,
      "explication": "Dans « 4 March », le mois est écrit en toutes lettres : il s’agit du 4 mars.",
      "options": [
       "March 4 means 3 April. (March 4 signifie le 3 avril.)",
       "4 March means 4 April. (4 March signifie le 4 avril.)",
       "March 4 means 4 May. (March 4 signifie le 4 mai.)",
       "4 March means 4 March. (4 March signifie le 4 mars.)"
      ],
      "question": "Quelle date est indiquée par « 4 March » ?"
     },
     {
      "bonne": 2,
      "explication": "« Payment due date » désigne la date limite à laquelle la facture doit être payée.",
      "options": [
       "Invoice number (numéro de facture)",
       "Payment due date (date limite de paiement)",
       "Unit price (prix unitaire)",
       "Delivery address (adresse de livraison)"
      ],
      "question": "Sur une facture, que faut-il repérer pour savoir quand payer ?"
     },
     {
      "bonne": 3,
      "explication": "« Do not enter » est une consigne d’interdiction qui signifie « N’entrez pas ».",
      "options": [
       "Keep the door closed. (Gardez la porte fermée.)",
       "Please wait here. (Veuillez attendre ici.)",
       "Do not enter. (N’entrez pas.)",
       "Turn left. (Tournez à gauche.)"
      ],
      "question": "Quelle consigne interdit d’entrer ?"
     }
    ]
   }
  ]
 },
 {
  "id": "espagnol",
  "nom": "Espagnol",
  "sigle": "ES",
  "sousTitre": "LVB · lettre de motivation",
  "desc": "Lettre de motivation, entretien, vocabulaire de l’entreprise.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "La lettre de motivation et le CV en espagnol",
    "resume": "Une candidature en espagnol doit répondre à une offre précise et tenir compte du pays visé, car les usages et certains intitulés varient. Le CV présente clairement les coordonnées utiles, le profil, la formation, les expériences, les compétences et les langues, dans un ordre lisible. La lettre complète le CV : elle indique le poste recherché, explique l’intérêt pour l’organisme et relie des qualités à des exemples concrets. Une formule d’appel adaptée, un registre formel et une conclusion professionnelle sont essentiels. Il faut éviter les traductions mot à mot, les affirmations invérifiables et les informations personnelles inutiles. La relecture vérifie accords, accents, cohérence et coordonnées.",
    "notions": [
     {
      "definition": "Document synthétique présentant les coordonnées utiles, la formation, les expériences, les compétences et les langues. L’intitulé espagnol courant est currículum vítae, c’est-à-dire CV.",
      "terme": "Le CV"
     },
     {
      "definition": "Texte qui accompagne le CV et explique l’intérêt du candidat pour le poste ainsi que l’adéquation de son profil. Les appellations espagnoles carta de presentación et carta de motivación signifient respectivement lettre de présentation et lettre de motivation.",
      "terme": "La lettre de candidature"
     },
     {
      "definition": "Forme de communication polie et professionnelle. On utilise notamment usted, qui correspond au vouvoiement, et des formulations courtoises adaptées au destinataire.",
      "terme": "Le registre formel"
     },
     {
      "definition": "Rubrique du CV consacrée aux emplois, stages et missions réalisés. En espagnol, experiencia profesional signifie expérience professionnelle.",
      "terme": "L’expérience professionnelle"
     },
     {
      "definition": "Capacités utiles pour le poste, comme organiser des dossiers, accueillir un public ou utiliser des outils bureautiques. En espagnol, competencias signifie compétences.",
      "terme": "Les compétences"
     }
    ],
    "flashcards": [
     {
      "recto": "Comment indiquer « Expérience professionnelle » dans un CV en espagnol ?",
      "verso": "Experiencia profesional — Expérience professionnelle."
     },
     {
      "recto": "Comment commencer une lettre pour présenter sa candidature à un poste d’assistant administratif ?",
      "verso": "Me dirijo a usted para presentar mi candidatura al puesto de auxiliar administrativo. — Je vous écris pour présenter ma candidature au poste d’assistant administratif."
     },
     {
      "recto": "Comment donner un exemple concret d’expérience acquise en stage ?",
      "verso": "Durante mis prácticas, organicé documentos y atendí consultas. — Pendant mon stage, j’ai organisé des documents et répondu à des demandes."
     },
     {
      "recto": "Comment écrire « Je joins mon CV » dans une lettre formelle ?",
      "verso": "Adjunto mi currículum vítae. — Je joins mon CV."
     },
     {
      "recto": "Comment conclure une lettre en restant disponible pour un entretien ?",
      "verso": "Quedo a su disposición para una entrevista. — Je reste à votre disposition pour un entretien."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "La lettre complète le CV : elle établit un lien entre les besoins du poste, les compétences du candidat et des exemples vérifiables.",
      "options": [
       "Recopier le CV sans ajouter d’information utile.",
       "Expliquer pourquoi le poste correspond au profil, avec des exemples précis.",
       "Énumérer des qualités sans les relier à l’offre.",
       "Demander immédiatement une décision de recrutement."
      ],
      "question": "Quel est l’objectif principal d’une lettre de candidature ?"
     },
     {
      "bonne": 0,
      "explication": "Experiencia profesional signifie expérience professionnelle. Formación académica signifie formation, datos personales signifie informations personnelles et idiomas signifie langues.",
      "options": [
       "Experiencia profesional — Expérience professionnelle",
       "Formación académica — Formation",
       "Datos personales — Informations personnelles",
       "Idiomas — Langues"
      ],
      "question": "Quelle rubrique espagnole désigne l’expérience professionnelle sur un CV ?"
     },
     {
      "bonne": 2,
      "explication": "Cette formule convient à un destinataire masculin dont on connaît le nom. Si l’identité ou le genre du destinataire ne sont pas connus, il faut choisir une formule adaptée à la situation plutôt que deviner.",
      "options": [
       "Hola, colega — Salut, collègue",
       "Buenos días, tío — Bonjour, mec",
       "Estimado señor García: — Monsieur García,",
       "A la próxima — À la prochaine"
      ],
      "question": "Quelle formule d’appel convient à une lettre formelle adressée à un homme dont le nom est García ?"
     },
     {
      "bonne": 1,
      "explication": "La phrase affirme une compétence et l’étaye par une mission précise réalisée en stage. Elle peut ensuite être reliée aux besoins de l’offre.",
      "options": [
       "Soy la persona más perfecta para el puesto. — Je suis la personne la plus parfaite pour le poste.",
       "Durante mis prácticas, organicé documentos administrativos. — Pendant mon stage, j’ai organisé des documents administratifs.",
       "Me gusta todo y puedo hacerlo todo. — J’aime tout et je peux tout faire.",
       "Necesito este empleo cuanto antes. — J’ai besoin de cet emploi au plus vite."
      ],
      "question": "Quelle phrase illustre le mieux une compétence par un exemple concret ?"
     },
     {
      "bonne": 3,
      "explication": "Les usages et certains intitulés peuvent varier selon le pays et le secteur. Il faut suivre l’offre, vérifier les usages locaux et adapter les mots sans supposer qu’il existe un format identique partout.",
      "options": [
       "Utiliser la même lettre sans la relire pour chaque candidature.",
       "Traduire littéralement chaque phrase française.",
       "Ajouter des informations personnelles sans lien avec le poste.",
       "Adapter le vocabulaire et la présentation au poste et au pays visés."
      ],
      "question": "Quelle méthode est la plus sûre pour préparer un CV et une lettre en espagnol ?"
     }
    ]
   },
   {
    "titre": "L’entretien d’embauche et parler de ses stages",
    "resume": "En entretien, Ilyes doit répondre avec précision, écouter la question et illustrer ses compétences par des situations de stage. Il peut présenter ses missions, les outils utilisés, les difficultés rencontrées et ce qu’il a appris, sans divulguer d’informations confidentielles. Les réponses gagnent à être structurées : contexte, action, résultat, puis bilan. Pour raconter le passé, le pretérito perfecto compuesto (passé composé espagnol) relie souvent un fait à la période actuelle ou à ses effets présents ; le pretérito indefinido (passé simple espagnol, selon la terminologie scolaire) présente un fait achevé dans une période passée et délimitée. Les usages du premier temps varient entre l’Espagne et l’Amérique latine. Les réponses doivent rester naturelles, honnêtes et adaptées au poste.",
    "notions": [
     {
      "definition": "Échange professionnel au cours duquel le candidat présente son parcours, répond aux questions et vérifie que le poste correspond à ses compétences. En espagnol, entrevista de trabajo signifie entretien d’embauche.",
      "terme": "L’entretien d’embauche"
     },
     {
      "definition": "En Espagne, prácticas ou período de prácticas désignent couramment un stage. Dans de nombreux pays d’Amérique latine, on rencontre aussi pasantía. Le terme varie selon le pays et le contexte.",
      "terme": "Le stage"
     },
     {
      "definition": "Temps composé de haber au présent et d’un participe passé, par exemple he realizado, soit « j’ai effectué ». Il présente souvent un fait lié à la période actuelle ou à ses conséquences présentes. Son emploi varie selon les régions.",
      "terme": "Le pretérito perfecto compuesto (passé composé espagnol)"
     },
     {
      "definition": "Temps simple du passé, par exemple realicé, soit « j’ai effectué » dans ce contexte. Il présente notamment un fait achevé dans une période passée et délimitée. La terminologie scolaire le rapproche du passé simple espagnol ; sa traduction française dépend du contexte.",
      "terme": "Le pretérito indefinido (passé simple espagnol dans la terminologie scolaire)"
     },
     {
      "definition": "Réponse qui présente une situation concrète, les actions menées, le résultat obtenu et ce qui a été appris. Elle rend les compétences plus crédibles qu’une simple liste de qualités.",
      "terme": "La réponse illustrée par un exemple"
     }
    ],
    "flashcards": [
     {
      "recto": "Comment dire « Cette année, j’ai effectué un stage » dans un usage courant en Espagne ?",
      "verso": "Este año he realizado prácticas. — Cette année, j’ai effectué un stage."
     },
     {
      "recto": "Comment raconter une action de stage terminée à un moment précis du passé ?",
      "verso": "Aprendí a gestionar documentos administrativos. — J’ai appris à gérer des documents administratifs."
     },
     {
      "recto": "Comment demander poliment quelles seront les principales missions du poste ?",
      "verso": "¿Podría explicarme cuáles serían mis principales tareas? — Pourriez-vous m’expliquer quelles seraient mes principales missions ?"
     },
     {
      "recto": "Comment décrire une responsabilité habituelle pendant un stage ?",
      "verso": "Me encargaba de clasificar los expedientes. — Je m’occupais de classer les dossiers."
     },
     {
      "recto": "Comment demander quelles qualités sont particulièrement recherchées pour le poste ?",
      "verso": "¿Qué competencias considera más importantes para este puesto? — Quelles compétences considérez-vous comme les plus importantes pour ce poste ?"
     }
    ],
    "quiz": [
     {
      "bonne": 0,
      "explication": "Dans l’usage courant de l’Espagne, le passé composé espagnol est fréquent avec une période encore en cours comme aujourd’hui. Dans plusieurs pays d’Amérique latine, le passé simple espagnol peut être plus courant dans un contexte comparable.",
      "options": [
       "he preparado — j’ai préparé",
       "preparé — j’ai préparé dans une période passée achevée",
       "preparaba — je préparais",
       "prepararé — je préparerai"
      ],
      "question": "Dans l’usage courant de l’Espagne, quelle forme complète le mieux « Hoy ... dos informes » (« Aujourd’hui, ... deux rapports ») si la journée est encore en cours ?"
     },
     {
      "bonne": 2,
      "explication": "Trabajé est au passé simple espagnol, le pretérito indefinido. Le repère « l’été dernier » situe l’action dans une période achevée.",
      "options": [
       "trabajaré — je travaillerai",
       "trabajaba — je travaillais",
       "trabajé — j’ai travaillé",
       "he trabajado — j’ai travaillé, avec un lien à la période actuelle"
      ],
      "question": "Quel choix utilise le pretérito indefinido (passé simple espagnol) dans « El verano pasado ... en una oficina » (« L’été dernier, ... dans un bureau ») ?"
     },
     {
      "bonne": 1,
      "explication": "Une réponse efficace décrit une expérience réelle et montre ce qu’Ilyes a fait ou appris. Les exemples rendent ses compétences vérifiables et adaptées au poste.",
      "options": [
       "Répéter des qualités générales sans les illustrer.",
       "Présenter une mission de stage, les actions réalisées et ce qui a été appris.",
       "Raconter toute sa scolarité sans tenir compte de la question.",
       "Affirmer qu’il sait tout faire, sans donner d’exemple."
      ],
      "question": "Quelle démarche rend une réponse à une question sur un stage la plus convaincante ?"
     },
     {
      "bonne": 3,
      "explication": "Pasantía est fréquent dans de nombreux pays d’Amérique latine, tandis que prácticas est courant en Espagne. Les usages ne sont pas uniformes : il faut vérifier le contexte local.",
      "options": [
       "horario — horaire",
       "entrevista — entretien",
       "proveedor — fournisseur",
       "pasantía — stage"
      ],
      "question": "Quel terme désigne souvent un stage dans plusieurs pays d’Amérique latine ?"
     },
     {
      "bonne": 0,
      "explication": "Un candidat peut présenter ses missions et ses compétences sans révéler de noms, de données ou de documents confidentiels. Il doit aussi rester honnête sur son rôle.",
      "options": [
       "Décrire les tâches effectuées sans divulguer de données confidentielles.",
       "Montrer des documents internes pour prouver son expérience.",
       "Exagérer ses responsabilités pour impressionner le recruteur.",
       "Donner des renseignements personnels sur les clients de l’entreprise."
      ],
      "question": "Comment parler d’un stage de façon professionnelle pendant un entretien ?"
     }
    ]
   },
   {
    "titre": "L’entreprise et l’administration en Espagne et en Amérique latine",
    "resume": "Les entreprises et les services administratifs utilisent des documents et des échanges pour organiser le travail : devis, factures, commandes, courriels et dossiers clients ou fournisseurs. En espagnol, le vocabulaire peut différer selon le pays et le secteur ; un même terme ne garantit pas une procédure identique. En Espagne comme dans les pays d’Amérique latine, les structures d’entreprise, les organismes publics et les démarches relèvent de cadres nationaux distincts. Il faut donc distinguer une entreprise privée d’une administration publique et vérifier les consignes locales. En situation professionnelle, Ilyes doit classer les informations, respecter la confidentialité, transmettre un message clair et employer un ton courtois. Comprendre les termes administratifs facilite l’accueil, le suivi des dossiers et la coopération.",
    "notions": [
     {
      "definition": "Organisation privée qui produit des biens ou propose des services. En espagnol, empresa privada signifie entreprise privée.",
      "terme": "L’entreprise privée"
     },
     {
      "definition": "Ensemble des organismes publics chargés de missions collectives. Les institutions et les démarches précises dépendent de chaque pays. En espagnol, administración pública signifie administration publique.",
      "terme": "L’administration publique"
     },
     {
      "definition": "Service qui peut assurer le suivi de documents, de commandes, de factures et de communications. Departamento de administración signifie service administratif ; son organisation varie selon l’entreprise.",
      "terme": "Le service administratif"
     },
     {
      "definition": "Le fournisseur livre un bien ou un service à l’entreprise ; le client achète ou reçoit ce bien ou ce service. En espagnol, proveedor signifie fournisseur et cliente signifie client ou cliente.",
      "terme": "Le fournisseur et le client"
     },
     {
      "definition": "Document lié à une opération commerciale : factura signifie facture, presupuesto signifie devis ou budget selon le contexte, et pedido signifie commande.",
      "terme": "Les documents commerciaux"
     }
    ],
    "flashcards": [
     {
      "recto": "Comment nommer le service administratif d’une entreprise ?",
      "verso": "El departamento de administración — Le service administratif."
     },
     {
      "recto": "Comment dire « Émettre une facture » ?",
      "verso": "Emitir una factura — Émettre une facture."
     },
     {
      "recto": "Comment dire « Le fournisseur a envoyé le devis » ?",
      "verso": "El proveedor ha enviado el presupuesto. — Le fournisseur a envoyé le devis. Selon le contexte, presupuesto peut aussi signifier budget."
     },
     {
      "recto": "Comment demander poliment de confirmer la réception d’un document ?",
      "verso": "¿Podría confirmar la recepción de este documento? — Pourriez-vous confirmer la réception de ce document ?"
     },
     {
      "recto": "Comment nommer l’administration publique ?",
      "verso": "La administración pública — L’administration publique."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "Une entreprise privée mène une activité économique. Une administration publique relève du service public ; ses missions et son organisation sont définies dans le cadre national concerné.",
      "options": [
       "Les deux désignent nécessairement le même organisme.",
       "L’entreprise privée exerce une activité économique ; l’administration publique assure des missions de service public.",
       "Une administration publique est toujours un fournisseur privé.",
       "Une entreprise privée ne peut jamais employer de personnel administratif."
      ],
      "question": "Quelle distinction générale faut-il faire entre une entreprise privée et une administration publique ?"
     },
     {
      "bonne": 3,
      "explication": "Factura signifie facture. Presupuesto peut désigner un devis ou un budget selon la situation, et pedido signifie commande.",
      "options": [
       "cliente — client",
       "pedido — commande",
       "proveedor — fournisseur",
       "factura — facture"
      ],
      "question": "Quel terme espagnol désigne une facture ?"
     },
     {
      "bonne": 0,
      "explication": "Proveedor signifie fournisseur : il fournit des biens ou des services. Cliente signifie client ou cliente.",
      "options": [
       "proveedor — fournisseur",
       "cliente — client ou cliente",
       "factura — facture",
       "pedido — commande"
      ],
      "question": "Quel terme désigne l’organisation qui fournit des biens ou des services à une entreprise ?"
     },
     {
      "bonne": 2,
      "explication": "Les mots et les démarches administratives peuvent varier selon le pays et le secteur. Il faut vérifier les consignes locales et ne pas supposer qu’un terme entraîne une procédure identique partout.",
      "options": [
       "Tous les pays hispanophones ont nécessairement les mêmes organismes publics.",
       "Un terme commercial a toujours exactement le même usage dans chaque pays.",
       "Les usages varient ; il faut vérifier les termes et les consignes du pays concerné.",
       "Il est inutile de préciser le pays dans une démarche administrative."
      ],
      "question": "Quelle précaution prendre lorsqu’on utilise des termes administratifs entre l’Espagne et l’Amérique latine ?"
     },
     {
      "bonne": 1,
      "explication": "Un suivi administratif fiable demande des informations exactes, une transmission claire et le respect de la confidentialité. Les dossiers ne doivent pas être communiqués à des personnes non autorisées.",
      "options": [
       "Transmettre un dossier sans vérifier son destinataire.",
       "Vérifier les informations, respecter la confidentialité et écrire un message clair.",
       "Conserver les documents sans les classer.",
       "Partager les coordonnées des clients dans un message collectif."
      ],
      "question": "Quelle pratique est la plus adaptée au suivi administratif d’un dossier ?"
     }
    ]
   }
  ]
 },
 {
  "id": "francais",
  "nom": "Français",
  "sigle": "FR",
  "sousTitre": "Épreuve écrite 2h30",
  "desc": "Texte argumentatif, résumé, écriture personnelle.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "Analyser un texte argumentatif",
    "resume": "Pour analyser un texte argumentatif, commence par repérer son thème, puis la thèse, c’est-à-dire l’idée que l’auteur défend ou conteste. Distingue-la des arguments, qui justifient cette position, et des exemples, qui rendent un argument concret. Observe l’organisation du raisonnement et les connecteurs logiques : ils signalent notamment la cause, l’opposition ou la conséquence. Étudie ensuite les procédés qui orientent le lecteur, comme les questions rhétoriques, les oppositions, les répétitions, les modalisateurs ou le vocabulaire valorisant et dévalorisant. Appuie chaque interprétation sur un mot ou un passage précis. Enfin, explique l’effet recherché : ne te contente pas de nommer un procédé.",
    "notions": [
     {
      "definition": "Sujet général abordé dans le texte.",
      "terme": "Thème"
     },
     {
      "definition": "Position ou idée principale que l’auteur cherche à faire accepter ou à défendre.",
      "terme": "Thèse"
     },
     {
      "definition": "Raison avancée pour justifier une thèse.",
      "terme": "Argument"
     },
     {
      "definition": "Fait, situation ou référence qui illustre un argument.",
      "terme": "Exemple"
     },
     {
      "definition": "Mot ou expression qui montre le lien logique entre deux idées, par exemple l’opposition ou la conséquence.",
      "terme": "Connecteur logique"
     }
    ],
    "flashcards": [
     {
      "recto": "Qu’est-ce que la thèse d’un texte argumentatif ?",
      "verso": "C’est l’idée principale que l’auteur défend ou conteste."
     },
     {
      "recto": "Quelle différence entre un argument et un exemple ?",
      "verso": "L’argument justifie la thèse ; l’exemple le rend concret et l’illustre."
     },
     {
      "recto": "Que signale le connecteur cependant ?",
      "verso": "Il introduit généralement une opposition ou une restriction."
     },
     {
      "recto": "Quel est l’intérêt de citer un passage précis dans une analyse ?",
      "verso": "La citation sert de preuve pour appuyer une interprétation du texte."
     },
     {
      "recto": "Pourquoi ne suffit-il pas de nommer un procédé ?",
      "verso": "Il faut aussi expliquer son effet et la manière dont il soutient l’argumentation."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "La thèse est la position défendue par l’auteur. Le thème désigne seulement le sujet général.",
      "options": [
       "Le sujet général du texte",
       "La position que l’auteur défend",
       "Un fait qui illustre une idée",
       "Un mot qui relie deux phrases"
      ],
      "question": "Que désigne la thèse dans un texte argumentatif ?"
     },
     {
      "bonne": 3,
      "explication": "L’argument explique pourquoi une thèse est défendable ; l’exemple rend cet argument concret.",
      "options": [
       "L’argument est toujours une citation, l’exemple toujours une opinion",
       "L’argument et l’exemple désignent la même chose",
       "L’argument justifie une idée, l’exemple l’illustre",
       "L’exemple donne la thèse, l’argument donne le thème"
      ],
      "question": "Quelle distinction entre argument et exemple est juste ?"
     },
     {
      "bonne": 1,
      "explication": "Cependant introduit le plus souvent une idée qui s’oppose à ce qui précède ou en limite la portée.",
      "options": [
       "Une opposition ou une restriction",
       "Une cause",
       "Une conclusion certaine",
       "Une énumération"
      ],
      "question": "Quel lien logique le mot cependant introduit-il généralement ?"
     },
     {
      "bonne": 3,
      "explication": "Les modalisateurs indiquent notamment le degré de certitude ou le jugement de l’auteur. Sans doute marque une réserve ou une certitude atténuée selon le contexte.",
      "options": [
       "Ils donnent toujours un exemple",
       "Ils remplacent la thèse",
       "Ils indiquent uniquement le temps du récit",
       "Ils expriment une appréciation ou le degré de certitude"
      ],
      "question": "À quoi servent notamment les modalisateurs dans un texte argumentatif ?"
     },
     {
      "bonne": 2,
      "explication": "Une analyse solide associe une interprétation à un élément précis du texte, puis explique l’effet produit.",
      "options": [
       "Énumérer les procédés sans les commenter",
       "Appuyer une interprétation sur un passage précis et expliquer son effet",
       "Donner son avis sans mentionner le texte",
       "Recopier de longs passages sans les expliquer"
      ],
      "question": "Quelle démarche permet de justifier une analyse ?"
     }
    ]
   },
   {
    "titre": "Résumer et reformuler sans recopier",
    "resume": "Le résumé doit restituer les idées essentielles d’un texte dans un format plus court, sans ajouter d’opinion ni modifier la pensée de l’auteur. Repère d’abord la thèse, les arguments et leurs liens, puis garde les informations indispensables à la progression. Reformule avec tes propres phrases : change la construction et le vocabulaire lorsque c’est possible, mais conserve le sens précis. Remplacer quelques mots par des synonymes en gardant la phrase d’origine constitue souvent une copie déguisée. Écarte les détails secondaires et les répétitions. Relis enfin ton texte en le comparant à la source : il doit être fidèle, clair, cohérent et compréhensible sans reprendre le texte mot à mot.",
    "notions": [
     {
      "definition": "Texte plus court qui restitue les idées essentielles d’un texte source.",
      "terme": "Résumé"
     },
     {
      "definition": "Façon de redire une idée avec ses propres phrases, sans en modifier le sens.",
      "terme": "Reformulation"
     },
     {
      "definition": "Idée nécessaire à la compréhension de la thèse ou du raisonnement.",
      "terme": "Idée essentielle"
     },
     {
      "definition": "Respect du sens et de la pensée exprimés dans le texte source.",
      "terme": "Fidélité"
     },
     {
      "definition": "Information qui précise ou illustre une idée, mais qui peut parfois être écartée dans un résumé.",
      "terme": "Détail secondaire"
     }
    ],
    "flashcards": [
     {
      "recto": "Quel est le but d’un résumé ?",
      "verso": "Restituer les idées essentielles d’un texte de façon plus courte et fidèle, sans ajouter son opinion."
     },
     {
      "recto": "Par quoi commencer pour résumer un texte argumentatif ?",
      "verso": "Repérer sa thèse, ses arguments et les liens entre les idées."
     },
     {
      "recto": "Que signifie reformuler une idée ?",
      "verso": "La redire avec une construction ou des mots différents, en conservant son sens."
     },
     {
      "recto": "Pourquoi remplacer seulement quelques mots par des synonymes ne suffit-il pas ?",
      "verso": "Parce que la phrase peut rester trop proche de l’original et constituer une copie déguisée."
     },
     {
      "recto": "Comment vérifier qu’un résumé est fidèle ?",
      "verso": "Le comparer au texte source pour vérifier les idées, leur sens et leur enchaînement, sans reprendre ses phrases mot à mot."
     }
    ],
    "quiz": [
     {
      "bonne": 3,
      "explication": "Un résumé réduit le texte en conservant ses idées essentielles et leur sens, sans ajouter d’opinion personnelle.",
      "options": [
       "Donner son avis sur toutes les idées",
       "Recopier les phrases les plus importantes",
       "Restituer les idées essentielles de façon plus courte et fidèle",
       "Remplacer la thèse de l’auteur par la sienne"
      ],
      "question": "Quel est le but principal d’un résumé ?"
     },
     {
      "bonne": 1,
      "explication": "Reformuler consiste à modifier la formulation tout en respectant l’idée d’origine.",
      "options": [
       "Redire une idée avec ses propres phrases en conservant le sens",
       "Changer la thèse pour la rendre plus convaincante",
       "Supprimer tous les liens logiques",
       "Ajouter un exemple personnel à chaque phrase"
      ],
      "question": "Que signifie reformuler une idée ?"
     },
     {
      "bonne": 3,
      "explication": "Les connecteurs rendent visibles les rapports entre les idées. Les supprimer peut déformer le raisonnement.",
      "options": [
       "Les remplacer tous par le mot et",
       "Les garder uniquement dans la première phrase",
       "Les supprimer pour raccourcir le texte",
       "Conserver les liens logiques importants entre les idées"
      ],
      "question": "Que faut-il faire des liens logiques dans un résumé ?"
     },
     {
      "bonne": 2,
      "explication": "Un simple remplacement de quelques mots peut conserver la structure et les formulations du texte source. Il faut aussi reconstruire les phrases.",
      "options": [
       "Il faut conserver les phrases originales pour être fidèle",
       "Il faut changer la formulation, pas seulement quelques mots",
       "Il suffit d’ajouter des guillemets",
       "Il faut modifier le sens de chaque idée"
      ],
      "question": "Comment éviter une copie déguisée lors d’une reformulation ?"
     },
     {
      "bonne": 3,
      "explication": "La comparaison avec le texte source permet de vérifier que le résumé reste fidèle, clair et cohérent, sans reprendre les phrases mot à mot.",
      "options": [
       "Vérifier seulement que le texte est long",
       "Ajouter une opinion personnelle pour le distinguer",
       "Comparer le sens et les idées au texte source",
       "Remplacer chaque mot par un synonyme"
      ],
      "question": "Quelle vérification faire après avoir rédigé un résumé ?"
     }
    ]
   },
   {
    "titre": "L’écriture personnelle : réponse argumentée de 250 à 300 mots",
    "resume": "L’écriture personnelle répond précisément à une question et défend une position personnelle à l’aide d’un raisonnement. Avant de rédiger, reformule le sujet pour éviter le hors-sujet et choisis une réponse claire, éventuellement nuancée. Organise tes idées en paragraphes : chaque paragraphe présente un argument, l’explique et l’appuie par un exemple pertinent, tiré de la vie courante, de l’actualité connue, d’une œuvre ou d’une expérience. Relie les étapes avec des connecteurs logiques. Une introduction situe le problème et annonce la position ; une conclusion répond nettement à la question. Pour la consigne de cet entraînement, rédige de 250 à 300 mots. Relis pour corriger la langue, la cohérence et le nombre de mots.",
    "notions": [
     {
      "definition": "Réponse défendue par la personne qui écrit en réaction à la question posée.",
      "terme": "Position personnelle"
     },
     {
      "definition": "Raison organisée qui soutient une position.",
      "terme": "Argument"
     },
     {
      "definition": "Fait ou situation concret qui aide à comprendre et à appuyer un argument.",
      "terme": "Exemple"
     },
     {
      "definition": "Mot ou expression qui relie les idées et indique leur rapport logique.",
      "terme": "Connecteur logique"
     },
     {
      "definition": "Partie finale qui répond à la question et ferme le raisonnement.",
      "terme": "Conclusion"
     }
    ],
    "flashcards": [
     {
      "recto": "Comment commencer une réponse personnelle argumentée ?",
      "verso": "Reformuler le sujet et choisir une position claire, éventuellement nuancée."
     },
     {
      "recto": "Que doit contenir un paragraphe argumentatif ?",
      "verso": "Un argument, son explication et un exemple pertinent qui l’illustre."
     },
     {
      "recto": "À quoi sert un connecteur logique dans une réponse ?",
      "verso": "À montrer le lien entre les idées, par exemple l’opposition, la cause ou la conséquence."
     },
     {
      "recto": "Quel est le rôle de la conclusion ?",
      "verso": "Répondre nettement à la question et rappeler la position défendue."
     },
     {
      "recto": "Quelle longueur viser pour cet entraînement ?",
      "verso": "De 250 à 300 mots, en vérifiant le nombre de mots après la rédaction."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "Une réponse personnelle doit traiter la question et rendre sa position compréhensible. Cette position peut être nuancée si elle reste claire.",
      "options": [
       "Raconter une expérience sans répondre au sujet",
       "Choisir une position claire qui répond à la question",
       "Présenter uniquement des idées opposées sans trancher",
       "Recopier l’énoncé en guise d’introduction"
      ],
      "question": "Comment éviter le hors-sujet dans une réponse personnelle ?"
     },
     {
      "bonne": 3,
      "explication": "Le paragraphe est convaincant quand l’argument est expliqué et soutenu par un exemple approprié.",
      "options": [
       "Une suite de citations sans commentaire",
       "Une opinion répétée plusieurs fois",
       "Un exemple sans lien avec la question",
       "Un argument expliqué et appuyé par un exemple pertinent"
      ],
      "question": "Quelle organisation convient à un paragraphe argumentatif ?"
     },
     {
      "bonne": 1,
      "explication": "L’exemple rend l’argument concret et aide à comprendre comment il soutient la position.",
      "options": [
       "Illustrer un argument par une situation pertinente",
       "Remplacer la réponse à la question",
       "Allonger le texte sans apporter d’idée",
       "Donner une preuve que l’auteur du sujet a tort"
      ],
      "question": "À quoi sert principalement un exemple dans la réponse ?"
     },
     {
      "bonne": 3,
      "explication": "Pour respecter la consigne de cet entraînement, la réponse doit compter entre 250 et 300 mots. Il faut donc vérifier sa longueur à la relecture.",
      "options": [
       "Écrire exactement 100 mots",
       "Ne pas compter les mots",
       "Rédiger de 250 à 300 mots",
       "Dépasser 500 mots pour développer chaque idée"
      ],
      "question": "Quelle longueur est demandée pour cet entraînement ?"
     },
     {
      "bonne": 2,
      "explication": "La conclusion apporte une réponse nette à la question et clôt le raisonnement, sans introduire un nouveau sujet.",
      "options": [
       "Présenter le premier argument sans le relier au sujet",
       "Répondre clairement à la question et fermer le raisonnement",
       "Ajouter plusieurs exemples sans expliquer leur lien",
       "Reprendre mot pour mot toute l’introduction"
      ],
      "question": "Quel est le rôle principal de la conclusion ?"
     }
    ]
   }
  ]
 },
 {
  "id": "maths",
  "nom": "Maths",
  "sigle": "MA",
  "sousTitre": "Épreuve sur ordinateur",
  "desc": "Statistiques à deux variables, suites, probabilités.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "Statistiques à deux variables : nuage, ajustement et prévision",
    "resume": "On étudie deux caractères quantitatifs relevés pour les mêmes individus : chaque couple (x_i ; y_i) est représenté par un point dans un nuage. Le point moyen est G(x̄ ; ȳ), avec x̄ = somme des x_i / n et ȳ = somme des y_i / n. Un ajustement affine donne une droite y = ax + b ; la calculatrice ou un tableur peut déterminer a et b, et la droite passe par G. Le coefficient de corrélation r, compris entre −1 et 1, renseigne sur le sens et la force de la liaison linéaire. Pour prévoir, remplacer x par la valeur étudiée dans ŷ = ax + b. Une corrélation n’établit pas une cause ; toute prévision, surtout hors des données, reste prudente.",
    "notions": [
     {
      "definition": "Représentation des couples (x_i ; y_i) sous forme de points. Sa forme donne une première indication sur le sens et la régularité de leur liaison.",
      "terme": "Nuage de points"
     },
     {
      "definition": "Point G(x̄ ; ȳ), où x̄ et ȳ sont les moyennes des deux séries. La droite d’ajustement affine usuelle passe par ce point.",
      "terme": "Point moyen"
     },
     {
      "definition": "Droite y = ax + b choisie pour représenter au mieux la tendance du nuage. La calculatrice ou un tableur peut déterminer ses coefficients.",
      "terme": "Droite d’ajustement affine"
     },
     {
      "definition": "Nombre compris entre −1 et 1 qui renseigne sur le sens et la force de la liaison linéaire : proche de 1, elle est positive et forte ; proche de −1, elle est négative et forte ; proche de 0, elle est faible.",
      "terme": "Coefficient de corrélation r"
     },
     {
      "definition": "Valeur estimée de y obtenue en remplaçant x par la valeur voulue dans l’équation de la droite. Une prévision hors des données observées est une extrapolation et doit être interprétée avec prudence.",
      "terme": "Prévision par ajustement"
     }
    ],
    "flashcards": [
     {
      "recto": "Pour n couples, le point moyen est G(x̄ ; ȳ) = (____ ; ____).",
      "verso": "x̄ = somme des x_i / n et ȳ = somme des y_i / n. Pour (1 ; 2) et (3 ; 6) : x̄ = (1 + 3) / 2 = 2 et ȳ = (2 + 6) / 2 = 4. Donc G(2 ; 4)."
     },
     {
      "recto": "Le coefficient directeur de la droite d’ajustement est a = [somme de (x_i − x̄)(y_i − ȳ)] / [somme de (x_i − x̄)²] = ____ .",
      "verso": "a = somme de (x_i − x̄)(y_i − ȳ) / somme de (x_i − x̄)². Pour x = 1, 2, 3 et y = 2, 4, 6, le numérateur vaut 2 + 0 + 2 = 4 et le dénominateur vaut 1 + 0 + 1 = 2. Donc a = 4 / 2 = 2."
     },
     {
      "recto": "Pour une droite d’ajustement y = ax + b passant par G(x̄ ; ȳ), b = ____ .",
      "verso": "b = ȳ − a x̄. Si G(2 ; 4) et a = 2, alors b = 4 − 2 × 2 = 0. La droite est donc y = 2x."
     },
     {
      "recto": "Le coefficient de corrélation est r = [somme de (x_i − x̄)(y_i − ȳ)] / √([somme de (x_i − x̄)²] × [somme de (y_i − ȳ)²]) = ____ .",
      "verso": "r = somme de (x_i − x̄)(y_i − ȳ) / √(somme de (x_i − x̄)² × somme de (y_i − ȳ)²). Pour x = 1, 2, 3 et y = 2, 4, 6, le numérateur vaut 4 et le dénominateur vaut √(2 × 8) = 4. Donc r = 1."
     },
     {
      "recto": "Pour prévoir une valeur de y à partir de x avec la droite y = ax + b, on calcule ŷ = ____ .",
      "verso": "On remplace x par la valeur étudiée dans ŷ = ax + b. Pour y = 2x + 3 et x = 5 : ŷ = 2 × 5 + 3 = 13."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "x̄ = (2 + 4 + 6) / 3 = 4 et ȳ = (4 + 8 + 9) / 3 = 7. Le point moyen est donc G(4 ; 7).",
      "options": [
       "G(3 ; 7)",
       "G(4 ; 7)",
       "G(4 ; 6)",
       "G(5 ; 7)"
      ],
      "question": "Quel est le point moyen des points (2 ; 4), (4 ; 8) et (6 ; 9) ?"
     },
     {
      "bonne": 2,
      "explication": "On remplace x par 8 : ŷ = 1,5 × 8 + 2 = 12 + 2 = 14.",
      "options": [
       "12",
       "14",
       "15",
       "16"
      ],
      "question": "La droite d’ajustement est y = 1,5x + 2. Quelle valeur prévoit-elle pour x = 8 ?"
     },
     {
      "bonne": 2,
      "explication": "La droite passe par G(4 ; 11), donc 11 = 2 × 4 + b. Ainsi b = 11 − 8 = 3.",
      "options": [
       "2",
       "3",
       "4",
       "19"
      ],
      "question": "Une droite d’ajustement de coefficient directeur 2 passe par le point moyen G(4 ; 11). Quelle est son ordonnée à l’origine b ?"
     },
     {
      "bonne": 2,
      "explication": "La valeur est négative, donc la liaison est décroissante. Sa valeur absolue est |−0,91| = 0,91, proche de 1 : la liaison linéaire est forte.",
      "options": [
       "Une liaison linéaire forte et positive",
       "Une liaison linéaire forte et négative",
       "Une liaison linéaire faible et positive",
       "Aucune liaison linéaire"
      ],
      "question": "Un nuage a un coefficient de corrélation r = −0,91. Quelle interprétation convient ?"
     },
     {
      "bonne": 3,
      "explication": "Entre les deux premiers points, le coefficient directeur vaut (6 − 4) / (2 − 1) = 2 ; la droite est donc de la forme y = 2x + b. Avec le point (1 ; 4), b = 4 − 2 × 1 = 2. Pour x = 5, ŷ = 2 × 5 + 2 = 12.",
      "options": [
       "10",
       "11",
       "12",
       "14"
      ],
      "question": "Les points (1 ; 4), (2 ; 6) et (3 ; 8) sont alignés. Quelle valeur de y prévoit la droite pour x = 5 ?"
     }
    ]
   },
   {
    "titre": "Suites arithmétiques et géométriques appliquées à la gestion",
    "resume": "Une suite modélise une quantité qui évolue par périodes, comme un stock, un chiffre d’affaires ou une épargne. Une hausse fixe convient à un ajout périodique constant, tandis qu’un pourcentage constant conduit généralement à une suite géométrique. Une suite arithmétique augmente ou diminue d’une même valeur r : u_(n+1) = u_n + r et u_n = u_0 + nr. Une suite géométrique est multipliée par un même facteur q : u_(n+1) = q × u_n et u_n = u_0 × q^n. Pour un taux t %, q = 1 + t / 100 pour une hausse, ou q = 1 − t / 100 pour une baisse. Le total de n termes arithmétiques vaut S_n = n(u_1 + u_n) / 2 ; le total géométrique, de u_0 à u_(n−1), vaut S_n = u_0(1 − q^n) / (1 − q), si q ≠ 1. Avant de calculer, vérifier l’indice initial, la période et l’unité. Un tableur peut aider à vérifier les termes obtenus.",
    "notions": [
     {
      "definition": "Suite dont chaque terme s’obtient en ajoutant toujours le même nombre r au terme précédent : u_(n+1) = u_n + r.",
      "terme": "Suite arithmétique"
     },
     {
      "definition": "Nombre r ajouté à chaque période dans une suite arithmétique. Il représente, par exemple, une hausse fixe de stock ou d’épargne.",
      "terme": "Raison arithmétique"
     },
     {
      "definition": "Suite dont chaque terme s’obtient en multipliant le terme précédent par le même nombre q : u_(n+1) = q × u_n.",
      "terme": "Suite géométrique"
     },
     {
      "definition": "Facteur par lequel on multiplie la quantité à chaque période. Pour une hausse de t %, q = 1 + t / 100 ; pour une baisse de t %, q = 1 − t / 100.",
      "terme": "Raison géométrique et facteur multiplicateur"
     },
     {
      "definition": "Addition des termes successifs d’une suite, par exemple pour calculer un total de versements ou de ventes. La formule dépend du type de suite et du nombre de termes.",
      "terme": "Somme de termes"
     }
    ],
    "flashcards": [
     {
      "recto": "Pour une suite arithmétique de premier terme u_0 et de raison r, u_n = ____ .",
      "verso": "u_n = u_0 + nr. Si u_0 = 120 et r = 15, alors u_4 = 120 + 4 × 15 = 180."
     },
     {
      "recto": "La somme des n premiers termes u_1 à u_n d’une suite arithmétique est S_n = ____ .",
      "verso": "S_n = n(u_1 + u_n) / 2. Pour u_1 = 20, une raison de 5 et 6 termes, u_6 = 20 + 5 × 5 = 45. Donc S_6 = 6(20 + 45) / 2 = 195."
     },
     {
      "recto": "Pour une suite géométrique de premier terme u_0 et de raison q, u_n = ____ .",
      "verso": "u_n = u_0 × q^n. Si u_0 = 500 et q = 0,9, alors u_3 = 500 × 0,9³ = 364,5."
     },
     {
      "recto": "Après une hausse de t %, le facteur multiplicateur est q = ____ ; après une baisse de t %, il est q = ____ .",
      "verso": "Hausse : q = 1 + t / 100. Baisse : q = 1 − t / 100. Pour une baisse de 10 %, q = 1 − 10 / 100 = 0,9."
     },
     {
      "recto": "La somme de n termes géométriques de u_0 à u_(n−1), si q ≠ 1, est S_n = ____ .",
      "verso": "S_n = u_0(1 − q^n) / (1 − q), si q ≠ 1. Pour u_0 = 10, q = 2 et n = 4 : S_4 = 10(1 − 2⁴) / (1 − 2) = 10 × (−15) / (−1) = 150. Si q = 1, la somme vaut n × u_0."
     }
    ],
    "quiz": [
     {
      "bonne": 3,
      "explication": "La suite est arithmétique : u_6 = u_0 + 6r = 120 + 6 × 15 = 210.",
      "options": [
       "195",
       "200",
       "210",
       "225"
      ],
      "question": "Une quantité vaut 120 au départ et augmente de 15 unités chaque mois. Si u_0 = 120, quelle est sa valeur après 6 mois ?"
     },
     {
      "bonne": 2,
      "explication": "Une hausse de 4 % correspond au facteur q = 1 + 4 / 100 = 1,04.",
      "options": [
       "0,04",
       "1,04",
       "0,96",
       "4"
      ],
      "question": "Quel facteur multiplicateur utiliser pour modéliser une hausse annuelle de 4 % ?"
     },
     {
      "bonne": 3,
      "explication": "Une baisse de 10 % donne q = 1 − 10 / 100 = 0,9. Après 3 périodes : u_3 = 500 × 0,9³ = 500 × 0,729 = 364,5.",
      "options": [
       "350",
       "360",
       "364,5",
       "450"
      ],
      "question": "Un stock de 500 unités baisse de 10 % à chaque période. Quelle quantité reste-t-il après 3 périodes ?"
     },
     {
      "bonne": 2,
      "explication": "Le sixième versement vaut u_6 = 20 + 5 × 5 = 45. Le total est S_6 = 6(20 + 45) / 2 = 195.",
      "options": [
       "180",
       "190",
       "195",
       "210"
      ],
      "question": "Une personne verse 20 € le premier mois, puis augmente son versement de 5 € chaque mois. Quel est le total versé sur 6 mois ?"
     },
     {
      "bonne": 2,
      "explication": "u_2 = u_0 × q² = 800 × 1,05² = 800 × 1,1025 = 882.",
      "options": [
       "840",
       "880",
       "882",
       "892,50"
      ],
      "question": "Un montant de 800 € augmente de 5 % par période. Quel montant obtient-on après 2 périodes ?"
     }
    ]
   },
   {
    "titre": "Probabilités : arbre, conditionnement et espérance",
    "resume": "Un arbre pondéré représente des étapes successives : la somme des probabilités des branches issues d’un même nœud vaut 1. La probabilité d’un chemin est le produit des probabilités inscrites sur ses branches ; pour un événement atteignable par plusieurs chemins, on additionne leurs probabilités. Si P(A) > 0, la probabilité de B sachant A est P_A(B) = P(A ∩ B) / P(A), donc P(A ∩ B) = P(A)P_A(B). Avec A et son contraire Ā, P(B) = P(A)P_A(B) + P(Ā)P_Ā(B). Pour une variable aléatoire X, l’espérance est E(X) = somme des x_i p_i. Elle donne un gain moyen théorique sur un grand nombre de répétitions, pas le résultat certain d’une partie.",
    "notions": [
     {
      "definition": "Schéma qui représente des étapes aléatoires successives. Les probabilités des branches issues d’un même nœud ont une somme égale à 1.",
      "terme": "Arbre pondéré"
     },
     {
      "definition": "Probabilité que A et B se réalisent tous les deux. Dans un arbre, la probabilité d’un chemin se calcule en multipliant les probabilités inscrites sur ses branches.",
      "terme": "Probabilité d’une intersection"
     },
     {
      "definition": "Probabilité de B lorsque l’on sait que A est réalisé : P_A(B) = P(A ∩ B) / P(A), si P(A) > 0.",
      "terme": "Probabilité conditionnelle"
     },
     {
      "definition": "Pour calculer P(B) à partir d’événements A et Ā qui forment une partition : P(B) = P(A)P_A(B) + P(Ā)P_Ā(B).",
      "terme": "Formule des probabilités totales"
     },
     {
      "definition": "Moyenne théorique des valeurs possibles d’une variable aléatoire, pondérées par leurs probabilités : E(X) = somme des x_i p_i. Elle décrit un résultat moyen à long terme, pas le résultat certain d’une expérience.",
      "terme": "Espérance"
     }
    ],
    "flashcards": [
     {
      "recto": "Dans un arbre, la probabilité d’un chemin A puis B est P(A ∩ B) = ____ .",
      "verso": "P(A ∩ B) = P(A) × P_A(B). Si P(A) = 0,4 et P_A(B) = 0,7, alors P(A ∩ B) = 0,4 × 0,7 = 0,28."
     },
     {
      "recto": "Si P(A) > 0, la probabilité de B sachant A est P_A(B) = ____ .",
      "verso": "P_A(B) = P(A ∩ B) / P(A). Si P(A ∩ B) = 0,18 et P(A) = 0,3, alors P_A(B) = 0,18 / 0,3 = 0,6."
     },
     {
      "recto": "Avec A et son contraire Ā, la formule des probabilités totales est P(B) = ____ .",
      "verso": "P(B) = P(A) × P_A(B) + P(Ā) × P_Ā(B). Si P(A) = 0,4, P_A(B) = 0,8 et P_Ā(B) = 0,2, alors P(B) = 0,4 × 0,8 + 0,6 × 0,2 = 0,44."
     },
     {
      "recto": "La probabilité de l’événement contraire de A est P(Ā) = ____ .",
      "verso": "P(Ā) = 1 − P(A). Si P(A) = 0,27, alors P(Ā) = 1 − 0,27 = 0,73."
     },
     {
      "recto": "Pour une variable aléatoire X prenant les valeurs x_i avec les probabilités p_i, son espérance est E(X) = ____ .",
      "verso": "E(X) = somme des x_i × p_i. Si X vaut 0 avec une probabilité de 0,2, 5 avec 0,5 et 12 avec 0,3, alors E(X) = 0 × 0,2 + 5 × 0,5 + 12 × 0,3 = 6,1."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "La probabilité du chemin est le produit des probabilités de ses branches : P(A ∩ B) = 0,35 × 0,8 = 0,28.",
      "options": [
       "0,15",
       "0,28",
       "0,43",
       "0,80"
      ],
      "question": "Dans un arbre, P(A) = 0,35 et P_A(B) = 0,8. Quelle est P(A ∩ B) ?"
     },
     {
      "bonne": 2,
      "explication": "P_A(B) = P(A ∩ B) / P(A) = 0,12 / 0,3 = 0,4.",
      "options": [
       "0,12",
       "0,4",
       "0,42",
       "2,5"
      ],
      "question": "On sait que P(A) = 0,3 et P(A ∩ B) = 0,12. Quelle est la probabilité de B sachant A ?"
     },
     {
      "bonne": 3,
      "explication": "P(Ā) = 1 − 0,4 = 0,6. Alors P(B) = 0,4 × 0,75 + 0,6 × 0,2 = 0,30 + 0,12 = 0,42.",
      "options": [
       "0,30",
       "0,40",
       "0,42",
       "0,75"
      ],
      "question": "On a P(A) = 0,4, P_A(B) = 0,75 et P_Ā(B) = 0,2. Quelle est P(B) ?"
     },
     {
      "bonne": 2,
      "explication": "E(X) = 10 × 0,3 + (−2) × 0,7 = 3 − 1,4 = 1,6.",
      "options": [
       "−1,6",
       "0,2",
       "1,6",
       "3,6"
      ],
      "question": "Un jeu rapporte 10 € avec une probabilité de 0,3 et fait perdre 2 € avec une probabilité de 0,7. Quelle est l’espérance du gain ?"
     },
     {
      "bonne": 3,
      "explication": "E(X) = 0 × 0,2 + 5 × 0,5 + 12 × 0,3 = 0 + 2,5 + 3,6 = 6,1.",
      "options": [
       "5",
       "5,5",
       "6",
       "6,1"
      ],
      "question": "Une variable X vaut 0 avec une probabilité de 0,2, 5 avec une probabilité de 0,5 et 12 avec une probabilité de 0,3. Quelle est son espérance ?"
     }
    ]
   }
  ]
 },
 {
  "id": "histoire-geo",
  "nom": "Histoire-Géo",
  "sigle": "HG",
  "sousTitre": "Épreuve écrite",
  "desc": "Puissances, démocratie, risques et développement durable.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "Les puissances mondiales au XXe siècle et la place de la France",
    "resume": "Au XXe siècle, les deux guerres mondiales bouleversent les rapports de force. Après 1945, les États-Unis et l’URSS dominent le monde : leur rivalité, appelée guerre froide, oppose deux modèles sans guerre directe généralisée entre eux. La décolonisation fait naître de nombreux États indépendants. En 1989, la chute du mur de Berlin symbolise l’effondrement du bloc soviétique ; l’URSS disparaît en 1991. Les États-Unis restent une puissance majeure, tandis que l’Union européenne et de nouveaux acteurs renforcent un monde multipolaire. La France, puissance moyenne à influence mondiale, s’appuie sur son siège permanent au Conseil de sécurité de l’ONU, sa dissuasion nucléaire, ses territoires ultramarins et son rôle dans l’Union européenne.",
    "notions": [
     {
      "definition": "État ou groupe d’États capable d’influencer les décisions et les relations à l’échelle mondiale grâce à ses moyens économiques, militaires, diplomatiques ou culturels.",
      "terme": "Puissance mondiale"
     },
     {
      "definition": "Rivalité entre les États-Unis et l’URSS après 1945, marquée par l’opposition de deux modèles et par des conflits indirects, sans guerre généralisée entre les deux superpuissances.",
      "terme": "Guerre froide"
     },
     {
      "definition": "Processus par lequel les territoires colonisés accèdent à l’indépendance et deviennent des États souverains.",
      "terme": "Décolonisation"
     },
     {
      "definition": "Organisation du monde dans laquelle plusieurs puissances ou groupes de puissances exercent une influence importante.",
      "terme": "Monde multipolaire"
     },
     {
      "definition": "Pays dont l’influence est réelle mais qui ne dispose pas de tous les moyens d’une superpuissance. La France conserve notamment une influence diplomatique, militaire et européenne.",
      "terme": "Puissance moyenne"
     }
    ],
    "flashcards": [
     {
      "recto": "Que désigne la période 1914-1918 ?",
      "verso": "La Première Guerre mondiale, conflit qui bouleverse les rapports de force en Europe et dans le monde."
     },
     {
      "recto": "Que désigne la période 1939-1945 ?",
      "verso": "La Seconde Guerre mondiale, conflit mondial qui s’achève par la défaite des puissances de l’Axe."
     },
     {
      "recto": "Pourquoi l’année 1947 est-elle souvent retenue comme le début de la guerre froide ?",
      "verso": "C’est un repère conventionnel pour le début de la rivalité organisée entre les États-Unis et l’URSS, qui défendent des modèles opposés."
     },
     {
      "recto": "Que symbolise la chute du mur de Berlin en 1989 ?",
      "verso": "Elle symbolise la fin de la division de Berlin et l’affaiblissement du bloc soviétique en Europe."
     },
     {
      "recto": "Quel événement majeur se produit en 1991 ?",
      "verso": "L’URSS disparaît. Plusieurs États indépendants lui succèdent."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "La guerre froide oppose principalement les États-Unis et l’URSS, ainsi que les modèles et les alliances associés à chacun.",
      "options": [
       "Une guerre permanente entre toutes les anciennes colonies et leurs métropoles",
       "Une rivalité entre les États-Unis et l’URSS, avec des conflits souvent indirects",
       "Une alliance politique entre les États-Unis et l’URSS",
       "Une période durant laquelle aucun conflit n’a lieu dans le monde"
      ],
      "question": "Quelle situation caractérise la guerre froide ?"
     },
     {
      "bonne": 0,
      "explication": "La chute du mur de Berlin en 1989 symbolise la fin de la division de la ville et l’affaiblissement du bloc soviétique.",
      "options": [
       "La chute du mur de Berlin",
       "La création de l’ONU",
       "La disparition de l’URSS",
       "Le début de la Première Guerre mondiale"
      ],
      "question": "Quel événement est associé à l’année 1989 ?"
     },
     {
      "bonne": 2,
      "explication": "La France est l’un des cinq membres permanents du Conseil de sécurité de l’ONU.",
      "options": [
       "La direction permanente de la Commission européenne",
       "La présidence permanente de l’Assemblée générale de l’ONU",
       "Un siège permanent au Conseil de sécurité de l’ONU",
       "Le pouvoir de décider seule des opérations de l’ONU"
      ],
      "question": "Quel élément contribue à l’influence diplomatique mondiale de la France ?"
     },
     {
      "bonne": 3,
      "explication": "La décolonisation correspond à l’accès à l’indépendance de territoires auparavant soumis à une puissance coloniale.",
      "options": [
       "La création d’un empire colonial par un État",
       "La formation d’une alliance militaire entre deux États",
       "La disparition de toutes les frontières nationales",
       "L’accès à l’indépendance de territoires colonisés"
      ],
      "question": "Que signifie le terme décolonisation ?"
     },
     {
      "bonne": 1,
      "explication": "Un monde multipolaire compte plusieurs centres de puissance, et non un seul État dominant ou deux blocs seulement.",
      "options": [
       "Un monde sans État ni frontière",
       "Un monde où plusieurs puissances exercent une influence importante",
       "Un monde dominé exclusivement par une seule puissance",
       "Un monde divisé uniquement entre deux empires coloniaux"
      ],
      "question": "Que désigne un monde multipolaire ?"
     }
    ]
   },
   {
    "titre": "Démocratie et citoyenneté en France : institutions, vote, engagement",
    "resume": "En France, la démocratie repose sur la souveraineté des citoyens, l’État de droit et des libertés garanties. La Constitution de 1958 organise la Ve République : le président de la République, le gouvernement et le Parlement ont des fonctions distinctes ; le Parlement comprend l’Assemblée nationale et le Sénat. Les citoyens participent notamment par le vote, à condition de remplir les conditions légales et d’être inscrits sur les listes électorales. Le suffrage universel masculin est instauré en 1848 ; les femmes obtiennent le droit de vote en 1944 et votent pour la première fois en 1945. La citoyenneté s’exerce aussi au quotidien par l’engagement associatif, syndical, collectif ou dans le débat public.",
    "notions": [
     {
      "definition": "Régime dans lequel les citoyens participent au pouvoir, directement ou par l’intermédiaire de représentants élus, dans le respect des libertés et de l’État de droit.",
      "terme": "Démocratie"
     },
     {
      "definition": "Texte fondamental qui fixe les règles d’organisation des pouvoirs publics et les principes de la République. La Constitution de 1958 fonde la Ve République.",
      "terme": "Constitution"
     },
     {
      "definition": "Droit des citoyens de choisir leurs représentants ou de répondre à une question soumise au vote, selon les règles prévues pour chaque élection.",
      "terme": "Suffrage"
     },
     {
      "definition": "Organe composé de l’Assemblée nationale et du Sénat. Il vote la loi et contrôle l’action du gouvernement.",
      "terme": "Parlement"
     },
     {
      "definition": "Participation à la vie collective, par exemple en votant, en s’engageant dans une association, en participant à une action collective ou en prenant part au débat public.",
      "terme": "Engagement citoyen"
     }
    ],
    "flashcards": [
     {
      "recto": "Que change l’année 1848 pour le droit de vote en France ?",
      "verso": "Le suffrage universel masculin est instauré : les hommes citoyens majeurs peuvent voter, sous réserve des conditions prévues."
     },
     {
      "recto": "Que reconnaît l’ordonnance du 21 avril 1944 ?",
      "verso": "Elle reconnaît aux femmes le droit de vote et l’éligibilité en France."
     },
     {
      "recto": "Quand les Françaises votent-elles pour la première fois ?",
      "verso": "Elles votent pour la première fois lors des élections municipales du 29 avril 1945."
     },
     {
      "recto": "Que se passe-t-il le 4 octobre 1958 ?",
      "verso": "La Constitution de la Ve République est promulguée. Elle organise les institutions de la République actuelle."
     },
     {
      "recto": "Que décide la réforme de 1962 concernant l’élection présidentielle ?",
      "verso": "Elle prévoit l’élection du président de la République au suffrage universel direct. La première élection présidentielle selon ce mode a lieu en 1965."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "La Constitution promulguée en 1958 met en place les institutions de la Ve République.",
      "options": [
       "La Constitution qui fonde la IVe République",
       "La création de l’Union européenne",
       "La Constitution qui fonde la Ve République",
       "La première élection présidentielle au suffrage universel direct"
      ],
      "question": "Quel est le rôle de la Constitution de 1958 ?"
     },
     {
      "bonne": 0,
      "explication": "Le Parlement comprend les deux chambres et participe à la vie démocratique en votant la loi et en contrôlant le gouvernement.",
      "options": [
       "Il comprend l’Assemblée nationale et le Sénat ; il vote la loi et contrôle le gouvernement",
       "Il comprend uniquement le président de la République et les ministres",
       "Il organise seul les élections municipales",
       "Il remplace les tribunaux dans le jugement des infractions"
      ],
      "question": "Quelle affirmation décrit correctement le Parlement français ?"
     },
     {
      "bonne": 3,
      "explication": "Les Françaises votent pour la première fois lors des élections municipales du 29 avril 1945.",
      "options": [
       "En 1848",
       "En 1958",
       "En 1962",
       "En 1945"
      ],
      "question": "En quelle année les Françaises votent-elles pour la première fois ?"
     },
     {
      "bonne": 1,
      "explication": "Pour voter à une élection présidentielle, il faut notamment être français, avoir 18 ans, jouir de ses droits civils et politiques et être inscrit sur les listes électorales.",
      "options": [
       "Il suffit d’avoir un emploi à temps plein",
       "Il faut remplir les conditions légales pour voter et être inscrit sur les listes électorales",
       "Il faut être propriétaire de son logement",
       "Il faut avoir déjà exercé un mandat politique"
      ],
      "question": "Quelle condition s’applique pour participer à une élection présidentielle en France ?"
     },
     {
      "bonne": 2,
      "explication": "Participer à une association est une forme d’engagement citoyen, même sans exercer de mandat électif.",
      "options": [
       "Éviter toute discussion sur les sujets collectifs",
       "Ne participer à aucune activité locale",
       "S’engager dans une association ou une action collective",
       "Remplacer les élus dans toutes leurs fonctions"
      ],
      "question": "Quel exemple correspond à un engagement citoyen ?"
     }
    ]
   },
   {
    "titre": "Risques et développement durable en France : risques naturels et industriels, gestion de crise, transition écologique",
    "resume": "En France, un risque apparaît lorsqu’un aléa (phénomène potentiellement dangereux) menace des personnes, des biens ou des activités exposés et vulnérables. Les aléas naturels comprennent notamment les inondations, tempêtes, séismes et sécheresses ; les risques industriels concernent les accidents liés à des installations, au transport de matières dangereuses ou à certaines activités. La prévention réduit l’exposition et la vulnérabilité grâce à la connaissance des risques, à l’aménagement et à l’information. En crise, les autorités organisent l’alerte, les secours et la protection de la population ; la préparation et le retour d’expérience comptent aussi. Le développement durable concilie enjeux environnementaux, sociaux et économiques. La transition écologique vise à réduire les émissions et les pollutions, tout en adaptant les territoires aux effets du changement climatique.",
    "notions": [
     {
      "definition": "Phénomène potentiellement dangereux, naturel ou lié à une activité humaine, qui peut se produire avec une certaine intensité et une certaine probabilité.",
      "terme": "Aléa"
     },
     {
      "definition": "Personnes, bâtiments, activités ou milieux susceptibles d’être touchés par un aléa.",
      "terme": "Enjeux"
     },
     {
      "definition": "Possibilité qu’un aléa cause des dommages lorsqu’il rencontre des enjeux exposés et vulnérables.",
      "terme": "Risque"
     },
     {
      "definition": "Ensemble des mesures prises avant une crise pour mieux connaître les dangers, réduire l’exposition et la vulnérabilité et préparer la population.",
      "terme": "Prévention"
     },
     {
      "definition": "Développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs, en tenant compte des enjeux environnementaux, sociaux et économiques.",
      "terme": "Développement durable"
     },
     {
      "definition": "Transformation des modes de production, de déplacement et de consommation pour réduire les émissions et les pollutions et mieux préserver les ressources et les milieux.",
      "terme": "Transition écologique"
     }
    ],
    "flashcards": [
     {
      "recto": "Que prévoit la loi du 13 juillet 1982 sur les catastrophes naturelles ?",
      "verso": "Elle met en place un régime légal d’indemnisation des dommages causés par les catastrophes naturelles, sous réserve des conditions prévues."
     },
     {
      "recto": "Quelle définition du développement durable est popularisée par le rapport Brundtland de 1987 ?",
      "verso": "Un développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs."
     },
     {
      "recto": "Que s’est-il passé le 21 septembre 2001 à Toulouse ?",
      "verso": "Une explosion majeure s’est produite sur le site de l’usine AZF. Cette catastrophe illustre les risques liés aux installations industrielles."
     },
     {
      "recto": "Que prévoit notamment la loi du 30 juillet 2003 sur les risques ?",
      "verso": "Elle renforce la prévention des risques technologiques et naturels, notamment avec la création des plans de prévention des risques technologiques autour de certains sites industriels."
     },
     {
      "recto": "Que se passe-t-il le 12 décembre 2015 à Paris ?",
      "verso": "L’Accord de Paris sur le climat est adopté. Il vise notamment à contenir la hausse de la température mondiale bien en dessous de 2 °C et à poursuivre les efforts pour la limiter à 1,5 °C."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "Un risque résulte de la rencontre entre un aléa et des enjeux exposés et vulnérables ; un phénomène dangereux n’entraîne donc pas automatiquement une catastrophe.",
      "options": [
       "La présence d’un phénomène naturel, même sans enjeu exposé",
       "La rencontre d’un aléa avec des enjeux exposés et vulnérables",
       "Toute activité humaine, même sans danger possible",
       "Une catastrophe déjà terminée"
      ],
      "question": "Comment définir un risque ?"
     },
     {
      "bonne": 3,
      "explication": "L’aménagement du territoire peut limiter la présence de personnes et de bâtiments dans les zones exposées : c’est une action de prévention.",
      "options": [
       "Attendre qu’un accident se produise avant d’agir",
       "Arrêter les secours pendant une alerte",
       "Construire davantage dans une zone connue pour ses inondations",
       "Limiter les constructions dans les zones exposées à un risque"
      ],
      "question": "Quelle action relève de la prévention des risques ?"
     },
     {
      "bonne": 0,
      "explication": "Lors d’une crise, les autorités organisent notamment l’alerte, les secours et la protection de la population.",
      "options": [
       "Diffuser l’alerte et coordonner les secours",
       "Supprimer les consignes de sécurité",
       "Attendre la fin de la crise pour informer la population",
       "Remplacer toute prévention par des évacuations improvisées"
      ],
      "question": "Que font les autorités pendant une crise ?"
     },
     {
      "bonne": 2,
      "explication": "Le développement durable cherche à concilier les besoins actuels et ceux des générations futures, en prenant en compte les dimensions environnementales, sociales et économiques.",
      "options": [
       "Développer l’économie sans tenir compte des effets sociaux ou environnementaux",
       "Interdire toute activité économique",
       "Répondre aux besoins présents sans compromettre ceux des générations futures",
       "Préserver uniquement les ressources d’un seul territoire"
      ],
      "question": "Quel objectif correspond au développement durable ?"
     },
     {
      "bonne": 1,
      "explication": "Un accident dans une usine chimique est un exemple de risque industriel, car il peut être lié à une installation et à ses activités.",
      "options": [
       "Une sécheresse dans une région agricole",
       "Un accident dans une usine chimique",
       "Un séisme dans une zone habitée",
       "Une tempête sur le littoral"
      ],
      "question": "Quelle situation illustre un risque industriel ?"
     }
    ]
   }
  ]
 },
 {
  "id": "economie-droit",
  "nom": "Éco-Droit",
  "sigle": "ED",
  "sousTitre": "Épreuve écrite",
  "desc": "Contrat de travail, protection sociale, consommation.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "Le contrat de travail : CDI, CDD, période d’essai et rupture",
    "resume": "Le CDI est la forme normale et générale de la relation de travail : il n’a pas de date de fin prévue. Le CDD est réservé à une tâche temporaire et aux cas autorisés par la loi ; il ne doit pas servir à pourvoir durablement un emploi lié à l’activité normale de l’entreprise. La période d’essai doit être prévue selon les règles applicables ; elle permet à chacun d’évaluer la relation et sa rupture obéit à des conditions. Le salarié doit effectuer le travail convenu, respecter les consignes légales et agir loyalement. L’employeur doit rémunérer le travail, fournir les moyens nécessaires et protéger la santé et la sécurité du salarié. Une rupture doit suivre les règles du contrat et du droit.",
    "notions": [
     {
      "definition": "Contrat de travail sans date de fin fixée à l’avance. Il peut être rompu selon les règles applicables, notamment par démission, licenciement ou rupture conventionnelle lorsque ses conditions sont réunies.",
      "terme": "CDI"
     },
     {
      "definition": "Contrat destiné à répondre à un besoin temporaire dans un cas autorisé par la loi. Il doit être écrit et préciser son motif.",
      "terme": "CDD"
     },
     {
      "definition": "Période prévue dans le contrat ou la lettre d’engagement qui permet aux deux parties d’évaluer la relation de travail. Elle n’est pas automatique et sa rupture est encadrée.",
      "terme": "Période d’essai"
     },
     {
      "definition": "Le salarié doit accomplir le travail convenu, respecter les consignes légales et agir loyalement. L’employeur doit notamment payer le salaire convenu et assurer la santé et la sécurité du salarié.",
      "terme": "Obligations des parties"
     },
     {
      "definition": "Fin du contrat selon les règles applicables. Un CDI peut prendre fin de plusieurs façons, tandis qu’un CDD arrive normalement à son terme et ne peut être rompu avant celui-ci que dans certains cas.",
      "terme": "Rupture du contrat de travail"
     }
    ],
    "flashcards": [
     {
      "recto": "Quelle est la différence essentielle entre un CDI et un CDD ?",
      "verso": "Le CDI n’a pas de date de fin prévue. Le CDD est conclu pour une tâche temporaire et dans un cas autorisé par la loi."
     },
     {
      "recto": "Dans quels cas un CDD peut-il être utilisé ?",
      "verso": "Il peut notamment servir à remplacer temporairement un salarié absent. Il ne doit pas pourvoir durablement un emploi lié à l’activité normale de l’entreprise."
     },
     {
      "recto": "À quoi sert la période d’essai ?",
      "verso": "Elle permet à l’employeur d’évaluer les compétences du salarié et au salarié d’apprécier le poste. Elle doit être prévue et sa rupture respecte des règles."
     },
     {
      "recto": "Quelles sont les principales obligations du salarié et de l’employeur ?",
      "verso": "Le salarié effectue le travail convenu et respecte les consignes légales. L’employeur rémunère le travail, fournit les moyens nécessaires et protège la santé et la sécurité du salarié."
     },
     {
      "recto": "Un CDD peut-il être rompu librement avant son terme ?",
      "verso": "Non. Sa rupture anticipée est limitée à certains cas prévus par la loi, par exemple un accord entre les parties ou une faute grave."
     }
    ],
    "quiz": [
     {
      "bonne": 0,
      "explication": "Le CDI est conclu sans date de fin prévue à l’avance. Cela ne signifie pas qu’il ne peut jamais être rompu.",
      "options": [
       "Il n’a pas de date de fin prévue à l’avance.",
       "Il doit toujours prendre fin à une date déterminée.",
       "Il est réservé au remplacement temporaire d’un salarié.",
       "Il ne peut jamais être rompu."
      ],
      "question": "Quelle caractéristique distingue principalement le CDI du CDD ?"
     },
     {
      "bonne": 1,
      "explication": "Le remplacement temporaire d’un salarié absent est un motif possible de CDD. Le CDD ne peut pas servir à occuper durablement un emploi lié à l’activité normale de l’entreprise.",
      "options": [
       "Pourvoir durablement un emploi permanent.",
       "Remplacer temporairement un salarié absent.",
       "Éviter de proposer un CDI à un salarié qui le demande.",
       "Mettre fin à un emploi sans respecter les règles de rupture."
      ],
      "question": "Laquelle de ces situations peut justifier le recours à un CDD ?"
     },
     {
      "bonne": 2,
      "explication": "La période d’essai permet à chaque partie d’évaluer la relation de travail. Elle doit être prévue et sa rupture doit respecter les règles applicables.",
      "options": [
       "Garantir au salarié un emploi jusqu’à la fin de l’année.",
       "Être obligatoire dans tous les contrats de travail.",
       "Permettre à l’employeur et au salarié d’évaluer la relation de travail.",
       "Autoriser uniquement l’employeur à rompre le contrat."
      ],
      "question": "Quel est le rôle principal de la période d’essai ?"
     },
     {
      "bonne": 3,
      "explication": "Le salarié doit réaliser le travail convenu et respecter les consignes légales de l’employeur, tout en agissant loyalement.",
      "options": [
       "Fixer seul son salaire après l’embauche.",
       "Refuser toutes les consignes de l’employeur.",
       "Remplacer son employeur dans ses obligations de sécurité.",
       "Effectuer le travail convenu et respecter les consignes légales."
      ],
      "question": "Laquelle est une obligation du salarié ?"
     },
     {
      "bonne": 1,
      "explication": "Un CDD ne peut pas être rompu librement avant son terme. La rupture anticipée est possible seulement dans certains cas prévus par la loi, dont l’accord des parties ou la faute grave.",
      "options": [
       "L’employeur peut toujours y mettre fin dès qu’il le souhaite.",
       "La rupture anticipée est limitée à certains cas prévus par la loi.",
       "Le salarié peut toujours partir sans motif ni formalité.",
       "Chaque partie peut y mettre fin en donnant simplement une semaine de préavis."
      ],
      "question": "Quelle affirmation concernant la rupture anticipée d’un CDD est juste ?"
     }
    ]
   },
   {
    "titre": "Protection sociale et chômage",
    "resume": "La protection sociale couvre des risques comme la maladie, la vieillesse ou la perte d’emploi. Elle repose notamment sur des cotisations et contributions versées par les employeurs et, selon les dispositifs, les salariés, ainsi que sur d’autres ressources. La fiche de paie présente une partie de ces prélèvements. En cas d’arrêt maladie prescrit, l’Assurance maladie peut verser des indemnités journalières (IJ) si les conditions d’ouverture des droits sont remplies. Elles compensent une partie du revenu perdu ; un délai de carence peut s’appliquer et un complément de l’employeur dépend de règles spécifiques. L’allocation d’aide au retour à l’emploi (ARE) n’est pas automatique : elle suppose notamment une inscription à France Travail et le respect des conditions applicables, dont celles liées à l’activité antérieure et à la recherche d’emploi.",
    "notions": [
     {
      "definition": "Ensemble des dispositifs qui protègent les personnes contre des risques sociaux, notamment la maladie, la vieillesse et la perte d’emploi.",
      "terme": "Protection sociale"
     },
     {
      "definition": "Prélèvements qui contribuent au financement de la protection sociale. Ils sont versés par les employeurs et, selon les dispositifs, par les salariés ; d’autres ressources peuvent aussi participer au financement.",
      "terme": "Cotisations et contributions sociales"
     },
     {
      "definition": "Sommes que l’Assurance maladie peut verser sous conditions lors d’un arrêt de travail, afin de compenser une partie de la perte de revenu.",
      "terme": "Indemnités journalières (IJ)"
     },
     {
      "definition": "Allocation versée par France Travail aux personnes qui remplissent les conditions applicables après une perte d’emploi. Son attribution n’est pas automatique.",
      "terme": "Allocation d’aide au retour à l’emploi (ARE)"
     },
     {
      "definition": "Période au début d’un arrêt durant laquelle l’indemnisation ne commence pas, lorsqu’un délai de carence est prévu. Sa durée et ses exceptions dépendent des règles applicables.",
      "terme": "Délai de carence"
     }
    ],
    "flashcards": [
     {
      "recto": "À quoi sert la protection sociale ?",
      "verso": "Elle protège les personnes contre différents risques, comme la maladie, la vieillesse ou la perte d’emploi."
     },
     {
      "recto": "À quoi contribuent les cotisations et contributions sociales ?",
      "verso": "Elles participent au financement de la protection sociale. Leur répartition entre employeurs et salariés dépend des dispositifs concernés."
     },
     {
      "recto": "Que sont les indemnités journalières en cas d’arrêt maladie ?",
      "verso": "Ce sont des sommes que l’Assurance maladie peut verser, sous conditions, pour compenser une partie du revenu perdu pendant un arrêt de travail."
     },
     {
      "recto": "L’allocation d’aide au retour à l’emploi (ARE) est-elle versée automatiquement après une perte d’emploi ?",
      "verso": "Non. Il faut remplir les conditions applicables, notamment celles liées à l’activité antérieure, à l’inscription à France Travail et à la recherche d’emploi."
     },
     {
      "recto": "Qu’appelle-t-on délai de carence ?",
      "verso": "C’est une période au début d’un arrêt pendant laquelle une indemnité ne peut pas être versée, lorsqu’un délai de carence s’applique. Des exceptions ou des règles particulières peuvent exister."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "La protection sociale couvre des risques qui peuvent affecter la situation ou les ressources des personnes, comme la maladie ou la vieillesse.",
      "options": [
       "Elle fixe les horaires de travail dans toutes les entreprises.",
       "Elle remplace les contrats de travail.",
       "Elle protège contre différents risques sociaux.",
       "Elle garantit un emploi à toute personne qui en demande un."
      ],
      "question": "Quel est le rôle principal de la protection sociale ?"
     },
     {
      "bonne": 0,
      "explication": "Les cotisations sociales participent au financement de la protection sociale. La part due par l’employeur n’est pas une retenue sur le salaire net du salarié.",
      "options": [
       "Elles contribuent au financement de la protection sociale.",
       "Elles sont toutes prélevées sur le salaire net du salarié.",
       "Elles sont uniquement versées par les personnes au chômage.",
       "Elles servent uniquement à payer les indemnités journalières."
      ],
      "question": "Quelle affirmation concernant les cotisations sociales est juste ?"
     },
     {
      "bonne": 3,
      "explication": "Les indemnités journalières peuvent compenser une partie de la perte de revenu lors d’un arrêt maladie, si les conditions d’ouverture des droits sont remplies.",
      "options": [
       "Elles remplacent toujours intégralement le salaire.",
       "Elles sont versées à toute personne, sans condition.",
       "Elles sont toujours payées par l’employeur.",
       "Elles peuvent compenser une partie du revenu perdu, sous conditions."
      ],
      "question": "À quoi peuvent servir les indemnités journalières lors d’un arrêt maladie ?"
     },
     {
      "bonne": 1,
      "explication": "L’ARE dépend de conditions, notamment celles liées à l’activité antérieure et à l’inscription à France Travail. La perte d’emploi ne déclenche donc pas automatiquement son versement.",
      "options": [
       "Elle est versée à toute personne qui quitte son emploi.",
       "Elle est soumise à des conditions et n’est pas automatique.",
       "Elle est toujours versée par l’Assurance maladie.",
       "Elle est accordée uniquement aux personnes qui n’ont jamais travaillé."
      ],
      "question": "Quelle affirmation concernant l’ARE est correcte ?"
     },
     {
      "bonne": 2,
      "explication": "Une fiche de paie présente des prélèvements sociaux et permet de distinguer notamment des cotisations salariales et patronales. Les règles varient selon les prélèvements.",
      "options": [
       "Toutes les cotisations affichées sont retirées du salaire net.",
       "La fiche de paie ne mentionne jamais de cotisations patronales.",
       "Certains prélèvements sont à la charge du salarié et d’autres de l’employeur.",
       "La fiche de paie détermine à elle seule le droit à l’ARE."
      ],
      "question": "Que peut-on retenir des cotisations présentées sur une fiche de paie ?"
     }
    ]
   },
   {
    "titre": "Responsabilité et droit de la consommation",
    "resume": "En responsabilité civile, une personne qui cause un dommage peut devoir le réparer, souvent par des dommages-intérêts ; selon le fondement, la preuve d’une faute, d’un dommage et d’un lien causal peut être nécessaire. La responsabilité pénale sanctionne une infraction au nom de la société et peut conduire à une peine ; les deux responsabilités peuvent être engagées pour un même fait. Le consommateur bénéficie de garanties légales, notamment la garantie légale de conformité due par le vendeur professionnel pour les biens concernés. Elle protège contre un défaut de conformité, selon les règles applicables. En cas de problème, il faut conserver contrat, facture et échanges, contacter le vendeur par écrit et demander une solution. Si le désaccord persiste, une médiation de la consommation ou une action en justice peut être envisagée.",
    "notions": [
     {
      "definition": "Obligation de réparer un dommage causé à autrui. Selon le fondement juridique, il peut notamment être nécessaire d’établir un dommage et un lien avec le fait à l’origine de celui-ci.",
      "terme": "Responsabilité civile"
     },
     {
      "definition": "Responsabilité encourue lorsqu’une infraction est commise. Elle peut entraîner une sanction prononcée selon les règles pénales.",
      "terme": "Responsabilité pénale"
     },
     {
      "definition": "Garantie légale due par le vendeur professionnel pour les biens concernés. Elle protège le consommateur lorsque le bien ne correspond pas au contrat ou présente un défaut de conformité.",
      "terme": "Garantie légale de conformité"
     },
     {
      "definition": "Garantie légale qui concerne un défaut caché, antérieur à la vente et suffisamment grave pour rendre le bien impropre à son usage ou en diminuer fortement l’usage.",
      "terme": "Garantie des vices cachés"
     },
     {
      "definition": "Pour résoudre un litige, le consommateur peut d’abord adresser une réclamation au professionnel. Si le désaccord persiste, une médiation de la consommation ou une action en justice peut être envisagée selon la situation.",
      "terme": "Recours du consommateur"
     }
    ],
    "flashcards": [
     {
      "recto": "Quel est l’objectif principal de la responsabilité civile ?",
      "verso": "Elle vise à réparer le dommage subi par une personne, par exemple par le versement de dommages-intérêts lorsque les conditions sont réunies."
     },
     {
      "recto": "Quel est l’objectif de la responsabilité pénale ?",
      "verso": "Elle sanctionne une infraction au nom de la société. La sanction dépend de l’infraction et des règles applicables."
     },
     {
      "recto": "Les responsabilités civile et pénale peuvent-elles être engagées pour un même fait ?",
      "verso": "Oui. Un même fait peut constituer une infraction et avoir causé un dommage à une victime."
     },
     {
      "recto": "Que protège la garantie légale de conformité ?",
      "verso": "Elle protège le consommateur lorsqu’un bien vendu par un professionnel présente un défaut de conformité, selon les conditions prévues par la loi."
     },
     {
      "recto": "Que faire si un produit acheté pose problème et que le vendeur ne trouve pas de solution ?",
      "verso": "Conserver les preuves, contacter le vendeur par écrit et formuler une réclamation. Si le désaccord persiste après cette démarche, le consommateur peut envisager une médiation de la consommation ou une action en justice."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "La responsabilité civile vise à réparer un dommage causé à autrui. Elle peut notamment conduire au versement de dommages-intérêts.",
      "options": [
       "Punir toute personne qui ne respecte pas une consigne de travail.",
       "Réparer un dommage causé à une personne.",
       "Annuler automatiquement tout contrat de vente.",
       "Remplacer toutes les garanties légales."
      ],
      "question": "Quel est l’objectif principal de la responsabilité civile ?"
     },
     {
      "bonne": 3,
      "explication": "La responsabilité pénale concerne la commission d’une infraction et peut entraîner une sanction au nom de la société.",
      "options": [
       "Obtenir automatiquement le remboursement d’un achat.",
       "Garantir qu’un contrat ne puisse jamais être rompu.",
       "Réparer uniquement les dommages matériels causés à un bien.",
       "Sanctionner une infraction selon les règles pénales."
      ],
      "question": "À quoi sert principalement la responsabilité pénale ?"
     },
     {
      "bonne": 0,
      "explication": "La garantie légale de conformité peut être invoquée contre le vendeur professionnel lorsqu’un bien présente un défaut de conformité, selon les conditions prévues par la loi.",
      "options": [
       "Elle protège le consommateur contre certains défauts de conformité d’un bien acheté à un professionnel.",
       "Elle couvre uniquement les dommages causés par un accident de la route.",
       "Elle est toujours une garantie commerciale facultative.",
       "Elle s’applique uniquement si le consommateur a perdu sa facture."
      ],
      "question": "Dans quel cas la garantie légale de conformité peut-elle être utile ?"
     },
     {
      "bonne": 2,
      "explication": "Il est utile de garder les preuves d’achat et les échanges, puis de réclamer une solution au vendeur. Si le litige persiste après cette démarche, une médiation peut être envisagée.",
      "options": [
       "Jeter le produit et attendre que le vendeur contacte le consommateur.",
       "S’adresser directement à la police pour obtenir un remboursement.",
       "Contacter le vendeur par écrit et conserver les preuves de la démarche.",
       "Publier les coordonnées personnelles du vendeur."
      ],
      "question": "Quelle est une première démarche utile en cas de litige avec un vendeur ?"
     },
     {
      "bonne": 1,
      "explication": "Un même fait peut causer un dommage à une victime et constituer une infraction. Les responsabilités civile et pénale peuvent alors être engagées selon les conditions légales.",
      "options": [
       "Non, une personne ne peut jamais relever que d’une seule responsabilité.",
       "Oui, elles peuvent être engagées pour un même fait.",
       "Oui, mais seulement si le vendeur donne son accord.",
       "Non, la responsabilité pénale concerne uniquement les entreprises."
      ],
      "question": "Un même fait peut-il engager à la fois la responsabilité civile et la responsabilité pénale ?"
     }
    ]
   }
  ]
 },
 {
  "id": "gestion-admin",
  "nom": "Gestion-Admin",
  "sigle": "GA",
  "sousTitre": "Pôle professionnel AGORA",
  "desc": "Facturation, TVA, fournisseurs, stocks, dossiers du personnel.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "Documents commerciaux et facturation",
    "resume": "Le devis présente une offre détaillée avant commande; il précise les prestations ou produits, quantités, prix et conditions. Le bon de livraison accompagne les biens et permet de vérifier les quantités reçues; il ne remplace pas la facture. La facture justifie la vente et doit comporter notamment une date, un numéro unique et continu, les identités, le détail, les montants HT, TVA, TTC et les conditions de paiement applicables. Pour une remise de 10 % sur 250 € HT : 250 × 0,10 = 25 €; le net HT vaut 225 €. À TVA de 20 % : 225 × 0,20 = 45 €, donc TTC = 270 €. Pour retrouver le TTC : HT × 1,20. Il faut vérifier les calculs et appliquer le taux correspondant à l’opération.",
    "notions": [
     {
      "definition": "Proposition commerciale établie avant la commande. Elle détaille les produits ou services, les quantités, les prix et les conditions de l’offre.",
      "terme": "Devis"
     },
     {
      "definition": "Document qui accompagne une livraison et aide à contrôler les biens reçus et leurs quantités. Il ne remplace pas la facture.",
      "terme": "Bon de livraison"
     },
     {
      "definition": "Document qui justifie la vente et récapitule les éléments facturés, les montants et les conditions de paiement. Elle comporte les mentions requises, dont une date, un numéro unique et les identités du vendeur et du client.",
      "terme": "Facture"
     },
     {
      "definition": "Réduction calculée sur le prix initial. Pour obtenir son montant, on multiplie le prix par le taux de remise exprimé en nombre décimal.",
      "terme": "Remise commerciale"
     },
     {
      "definition": "Le montant HT ne comprend pas la TVA. Le montant TTC comprend le HT et la TVA. À 20 %, TTC = HT × 1,20.",
      "terme": "HT, TVA et TTC"
     }
    ],
    "flashcards": [
     {
      "recto": "À quoi sert un devis ?",
      "verso": "Il présente avant la commande les produits ou prestations proposés, leurs quantités, leurs prix et les conditions de l’offre."
     },
     {
      "recto": "Quel est le rôle du bon de livraison ?",
      "verso": "Il accompagne les biens livrés et permet de vérifier les quantités et les produits reçus par rapport à la commande."
     },
     {
      "recto": "À quoi sert une facture ?",
      "verso": "Elle justifie la vente et indique notamment les éléments vendus, les montants HT, la TVA, le montant TTC et les conditions de paiement applicables."
     },
     {
      "recto": "Comment calculer une remise de 10 % sur 250 € HT ?",
      "verso": "Remise : 250 × 0,10 = 25 €. Net HT : 250 − 25 = 225 €."
     },
     {
      "recto": "Comment passer du montant HT au montant TTC avec une TVA de 20 % ?",
      "verso": "TTC = HT × 1,20. Par exemple, pour 225 € HT : 225 × 1,20 = 270 € TTC."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "Le bon de livraison accompagne les biens et sert à vérifier leur réception. La facture justifie la vente.",
      "options": [
       "Calculer automatiquement la TVA",
       "Vérifier les biens et quantités reçus",
       "Remplacer le devis accepté",
       "Fixer le numéro de facture"
      ],
      "question": "À quoi sert principalement un bon de livraison ?"
     },
     {
      "bonne": 3,
      "explication": "10 % de 250 € valent 25 €. Le prix après remise est donc de 250 − 25 = 225 € HT.",
      "options": [
       "200 € HT",
       "215 € HT",
       "225 € HT",
       "240 € HT"
      ],
      "question": "Un article coûte 250 € HT. Quel est son prix après une remise de 10 % ?"
     },
     {
      "bonne": 1,
      "explication": "La TVA vaut 225 × 0,20 = 45 €. Le montant TTC est donc de 225 + 45 = 270 €.",
      "options": [
       "270 € TTC",
       "245 € TTC",
       "225 € TTC",
       "280 € TTC"
      ],
      "question": "Quel est le montant TTC de 225 € HT avec une TVA de 20 % ?"
     },
     {
      "bonne": 3,
      "explication": "Une facture doit notamment comporter une date et un numéro unique, ainsi que les identités du vendeur et du client.",
      "options": [
       "Le numéro de téléphone personnel de chaque salarié",
       "La signature du livreur dans tous les cas",
       "Le prix d’achat du fournisseur",
       "Une date, un numéro unique et les identités des parties"
      ],
      "question": "Quel ensemble correspond à des éléments importants d’une facture ?"
     },
     {
      "bonne": 2,
      "explication": "La facture se calcule en ajoutant au montant HT la TVA. Avec une TVA de 20 %, on multiplie le HT par 1,20.",
      "options": [
       "TTC = HT × 0,20",
       "TTC = HT × 1,20",
       "TTC = HT ÷ 1,20",
       "TTC = HT − 0,20"
      ],
      "question": "Quelle formule permet de calculer le TTC avec une TVA de 20 % ?"
     }
    ]
   },
   {
    "titre": "Suivi des fournisseurs et des stocks",
    "resume": "Comparer les offres fournisseurs ne consiste pas à retenir le prix affiché seul : il faut examiner le coût total (prix, transport, remises), la qualité, les délais, les conditions de paiement et la fiabilité. Une relance rappelle poliment une commande attendue, une livraison ou une facture impayée, en citant les références et en demandant une échéance claire. L’inventaire physique compte les articles présents et permet de comparer le stock réel au stock théorique, puis d’expliquer les écarts. Le seuil de réapprovisionnement couvre la consommation pendant le délai de livraison, avec un stock de sécurité si nécessaire. Exemple : consommation de 8 unités par jour, délai de 5 jours et sécurité de 12 unités donnent un seuil de 8 × 5 + 12 = 52 unités. Il faut commander lorsque le stock atteint ce seuil.",
    "notions": [
     {
      "definition": "Examen de plusieurs propositions en tenant compte du coût total, mais aussi de la qualité, des délais, des conditions de paiement et de la fiabilité.",
      "terme": "Comparaison d’offres"
     },
     {
      "definition": "Message ou échange professionnel qui rappelle une demande en attente et sollicite une réponse ou une échéance.",
      "terme": "Relance fournisseur"
     },
     {
      "definition": "Comptage ou relevé des biens réellement présents, permettant de les comparer aux quantités enregistrées.",
      "terme": "Inventaire physique"
     },
     {
      "definition": "Quantité enregistrée dans les documents ou le logiciel de suivi. Elle peut différer du stock réel et doit être rapprochée de l’inventaire.",
      "terme": "Stock théorique"
     },
     {
      "definition": "Niveau de stock qui déclenche une commande afin de couvrir les besoins pendant le délai de livraison, en tenant compte, si nécessaire, d’un stock de sécurité.",
      "terme": "Seuil de réapprovisionnement"
     }
    ],
    "flashcards": [
     {
      "recto": "Quels éléments comparer dans des offres de fournisseurs ?",
      "verso": "Le coût total, la qualité, les délais, les conditions de paiement et la fiabilité du fournisseur."
     },
     {
      "recto": "Que doit contenir une relance fournisseur efficace ?",
      "verso": "Un rappel courtois, les références utiles de la commande ou de la facture et une demande claire sur la date prévue ou l’action attendue."
     },
     {
      "recto": "Qu’est-ce qu’un inventaire physique ?",
      "verso": "Le comptage ou le relevé des articles réellement présents dans le stock."
     },
     {
      "recto": "Comment calcule-t-on un seuil de réapprovisionnement simple ?",
      "verso": "Seuil = consommation pendant le délai de livraison + stock de sécurité éventuel."
     },
     {
      "recto": "Quand faut-il envisager de réapprovisionner ?",
      "verso": "Lorsque le stock atteint le seuil de réapprovisionnement ou passe en dessous."
     }
    ],
    "quiz": [
     {
      "bonne": 3,
      "explication": "Le meilleur choix dépend du coût total et d’autres critères utiles comme la qualité, les délais, le paiement et la fiabilité.",
      "options": [
       "Comparer uniquement le prix affiché",
       "Choisir systématiquement le fournisseur le plus proche",
       "Comparer le coût total, la qualité, les délais et les conditions",
       "Choisir l’offre reçue en premier"
      ],
      "question": "Quelle méthode aide à comparer correctement des offres de fournisseurs ?"
     },
     {
      "bonne": 1,
      "explication": "Consommation pendant le délai : 8 × 5 = 40 unités. Avec 12 unités de sécurité, le seuil est de 40 + 12 = 52 unités.",
      "options": [
       "52 unités",
       "40 unités",
       "20 unités",
       "60 unités"
      ],
      "question": "La consommation est de 8 unités par jour, le délai de livraison de 5 jours et le stock de sécurité de 12 unités. Quel est le seuil ?"
     },
     {
      "bonne": 3,
      "explication": "L’inventaire physique porte sur les articles réellement présents; il permet ensuite de comparer le stock réel au stock théorique.",
      "options": [
       "Le montant total des factures fournisseurs",
       "La liste des commandes à venir",
       "La quantité prévue dans le devis",
       "Le comptage des articles présents dans le stock"
      ],
      "question": "Que réalise-t-on lors d’un inventaire physique ?"
     },
     {
      "bonne": 2,
      "explication": "Une relance rappelle une demande en attente de manière professionnelle. Les références et une demande d’échéance facilitent le traitement.",
      "options": [
       "Annuler automatiquement la commande",
       "Rappeler la demande et demander une échéance claire",
       "Modifier le prix sans prévenir le fournisseur",
       "Remplacer le bon de livraison"
      ],
      "question": "Quel est l’objectif d’une relance adressée à un fournisseur ?"
     },
     {
      "bonne": 3,
      "explication": "Le seuil tient compte de la consommation pendant le délai de livraison et peut inclure un stock de sécurité.",
      "options": [
       "Seuil = prix unitaire × quantité commandée",
       "Seuil = stock théorique − stock réel",
       "Seuil = consommation pendant le délai + stock de sécurité éventuel",
       "Seuil = délai de livraison ÷ consommation"
      ],
      "question": "Quelle formule correspond au seuil de réapprovisionnement simple ?"
     }
    ]
   },
   {
    "titre": "Gestion administrative du personnel et des dossiers",
    "resume": "Le suivi administratif du personnel repose sur des dossiers fiables et à jour. Le registre unique du personnel recense les personnes employées et les stagiaires selon les règles applicables; les inscriptions sont réalisées au moment requis et dans l’ordre prévu. Le dossier individuel rassemble les documents utiles, notamment le contrat lorsqu’il est établi, et les éléments de suivi des absences, sans collecter d’informations inutiles. Une absence se suit selon la procédure interne et les justificatifs demandés; les informations de santé doivent rester protégées. Pour mesurer un taux d’absence, on peut calculer les heures d’absence ÷ heures théoriquement prévues × 100, sur la même période et la même base. L’archivage respecte les durées applicables à chaque document, puis sa destruction sécurisée. Le RGPD impose finalité définie, données limitées, accès contrôlé et sécurité.",
    "notions": [
     {
      "definition": "Registre qui recense les personnes employées et les stagiaires selon les règles applicables; les inscriptions doivent respecter les modalités prévues.",
      "terme": "Registre unique du personnel"
     },
     {
      "definition": "Ensemble des documents utiles au suivi administratif d’une personne salariée, conservés avec un accès limité aux personnes autorisées.",
      "terme": "Dossier du personnel"
     },
     {
      "definition": "Suivi administratif d’une période où la personne n’est pas présente, selon la procédure prévue et avec les justificatifs demandés, sans collecter d’informations inutiles.",
      "terme": "Suivi des absences"
     },
     {
      "definition": "Conservation organisée des documents pendant la durée applicable à chacun, puis destruction sécurisée lorsqu’ils n’ont plus à être conservés.",
      "terme": "Archivage"
     },
     {
      "definition": "Cadre de protection des données personnelles qui implique notamment une finalité définie, des données limitées au besoin, un accès contrôlé et des mesures de sécurité.",
      "terme": "RGPD"
     }
    ],
    "flashcards": [
     {
      "recto": "À quoi sert le registre unique du personnel ?",
      "verso": "Il recense les personnes employées et les stagiaires selon les règles applicables. Les inscriptions sont réalisées au moment requis et dans l’ordre prévu."
     },
     {
      "recto": "Que faut-il vérifier dans le suivi d’un contrat de travail ?",
      "verso": "La présence des documents utiles et la cohérence des informations importantes, comme le poste, la durée et les conditions prévues."
     },
     {
      "recto": "Comment calculer un taux d’absence en heures ?",
      "verso": "Heures d’absence ÷ heures théoriquement prévues × 100, en utilisant la même période et la même base."
     },
     {
      "recto": "Pourquoi limiter l’accès aux dossiers du personnel ?",
      "verso": "Ils contiennent des données personnelles. Seules les personnes autorisées ayant besoin de ces informations doivent y accéder."
     },
     {
      "recto": "Que faut-il vérifier avant de détruire un document archivé ?",
      "verso": "La durée de conservation applicable à ce type de document. Une fois cette durée respectée, la destruction doit être sécurisée."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "Le registre unique du personnel recense les personnes employées et les stagiaires selon les règles applicables. Il ne remplace pas les dossiers individuels.",
      "options": [
       "Établir les factures des fournisseurs",
       "Recenser les personnes employées et les stagiaires selon les règles applicables",
       "Calculer les stocks de l’entreprise",
       "Remplacer les contrats de travail"
      ],
      "question": "Quel est le rôle du registre unique du personnel ?"
     },
     {
      "bonne": 3,
      "explication": "Le suivi administratif permet de traiter l’absence selon la procédure prévue et de gérer les justificatifs demandés, sans recueillir de données inutiles.",
      "options": [
       "Diffuser les informations d’absence à tous les salariés",
       "Remplacer le contrat de travail",
       "Conserver toute information de santé sans limite",
       "Suivre l’absence selon la procédure et les justificatifs demandés"
      ],
      "question": "Comment traiter administrativement une absence ?"
     },
     {
      "bonne": 1,
      "explication": "Le taux se calcule en divisant les heures d’absence par les heures théoriquement prévues, puis en multipliant par 100 : 6 ÷ 120 × 100 = 5 %.",
      "options": [
       "5 %",
       "6 %",
       "20 %",
       "50 %"
      ],
      "question": "Une équipe a compté 6 heures d’absence sur 120 heures théoriquement prévues. Quel est le taux d’absence ?"
     },
     {
      "bonne": 3,
      "explication": "Les dossiers du personnel contiennent des données personnelles. Le RGPD conduit à limiter leur accès aux personnes autorisées qui en ont besoin.",
      "options": [
       "Rendre les dossiers accessibles à toute l’entreprise",
       "Conserver toutes les données sans limite",
       "Limiter l’accès aux personnes autorisées qui en ont besoin",
       "Transmettre les dossiers à tous les fournisseurs"
      ],
      "question": "Quelle pratique protège la confidentialité des dossiers du personnel ?"
     },
     {
      "bonne": 2,
      "explication": "La durée de conservation dépend du type de document. Il faut la vérifier avant toute destruction, qui doit être sécurisée.",
      "options": [
       "Détruire tout document dès sa création",
       "Vérifier la durée applicable avant une destruction sécurisée",
       "Conserver tous les documents sous forme papier uniquement",
       "Archiver sans jamais appliquer de règles de conservation"
      ],
      "question": "Quelle démarche adopter pour l’archivage des documents du personnel ?"
     }
    ]
   }
  ]
 },
 {
  "id": "arts-appliques",
  "nom": "Arts appliqués",
  "sigle": "AA",
  "sousTitre": "Épreuve ponctuelle",
  "desc": "Image, identité visuelle, design d’espace.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "Les composantes de l’image : cadrage, couleurs, typographie et hiérarchie visuelle",
    "resume": "Pour analyser ou concevoir une image, observe d’abord son cadrage : il délimite ce qui est montré et oriente le regard. Un plan rapproché met un détail en avant ; un plan large situe un lieu ou une situation. Les couleurs produisent des contrastes et des impressions, mais leur sens dépend du contexte. La typographie doit rester lisible et correspondre au message : taille, épaisseur, forme et espacement comptent. La hiérarchie visuelle organise les informations selon leur importance grâce à la taille, la position, la couleur et les contrastes. Le parcours du regard doit conduire clairement du message principal aux détails pratiques.",
    "notions": [
     {
      "definition": "Choix de la partie d’une scène ou d’un sujet visible dans une image. Il oriente le regard et détermine ce que le public découvre.",
      "terme": "Cadrage"
     },
     {
      "definition": "Différence perceptible entre des éléments, par exemple entre une couleur claire et une couleur foncée. Il aide à distinguer les informations.",
      "terme": "Contraste"
     },
     {
      "definition": "Aspect visuel des caractères : forme des lettres, taille, épaisseur et espacement. Ces choix doivent servir le message et rester lisibles.",
      "terme": "Typographie"
     },
     {
      "definition": "Organisation des informations selon leur importance, pour que l’on repère d’abord le message principal puis les détails.",
      "terme": "Hiérarchie visuelle"
     },
     {
      "definition": "Facilité avec laquelle un texte ou un élément graphique peut être distingué et compris, notamment selon sa taille et son contraste avec le fond.",
      "terme": "Lisibilité"
     }
    ],
    "flashcards": [
     {
      "recto": "Que délimite le cadrage d’une image ?",
      "verso": "Le cadrage délimite ce qui apparaît dans l’image et influence la manière dont le regard la parcourt."
     },
     {
      "recto": "Quel effet produit généralement un plan large ?",
      "verso": "Il montre une zone étendue et permet de situer un lieu ou une situation."
     },
     {
      "recto": "Pourquoi utiliser un contraste de couleurs ?",
      "verso": "Pour distinguer des éléments, rendre une information plus visible ou guider le regard."
     },
     {
      "recto": "Quels choix typographiques influencent la lisibilité ?",
      "verso": "La taille, la forme des lettres, leur épaisseur et leur espacement."
     },
     {
      "recto": "Comment créer une hiérarchie visuelle claire ?",
      "verso": "En donnant plus de poids aux informations principales, par exemple grâce à leur taille, leur position ou leur contraste."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "Le plan large montre une zone étendue et donne des repères sur le lieu. Un cadrage rapproché mettrait plutôt l’accent sur un détail.",
      "options": [
       "Choisir un très gros plan sur un objet",
       "Choisir un plan large qui montre l’ensemble du lieu",
       "Recadrer uniquement le visage d’un usager",
       "Supprimer l’arrière-plan sans montrer le lieu"
      ],
      "question": "Pour présenter clairement l’aménagement complet d’un espace sur une image, quel cadrage est le plus adapté ?"
     },
     {
      "bonne": 2,
      "explication": "Un bon contraste aide à distinguer les éléments et à repérer les informations importantes. Il ne sert pas seulement à décorer.",
      "options": [
       "Choisir des couleurs proches pour tous les éléments",
       "Utiliser le plus grand nombre possible de couleurs",
       "Créer une différence visible entre le texte et son fond",
       "Rendre toutes les informations de même importance"
      ],
      "question": "À quoi sert notamment un contraste marqué entre le texte et son fond ?"
     },
     {
      "bonne": 0,
      "explication": "La taille, l’épaisseur et la forme des caractères sont des choix typographiques. Ils influencent l’apparence et la lisibilité du texte.",
      "options": [
       "La forme et l’épaisseur des lettres",
       "La distance entre deux bâtiments",
       "Le matériau d’un panneau",
       "La quantité de lumière dans une pièce"
      ],
      "question": "Lequel de ces choix relève de la typographie ?"
     },
     {
      "bonne": 3,
      "explication": "Un titre plus visible permet de repérer d’abord le sujet. Les informations secondaires peuvent ensuite être lues dans un ordre clair.",
      "options": [
       "Placer toutes les informations dans la même taille",
       "Utiliser une couleur différente pour chaque ligne, sans logique",
       "Réduire le titre pour mettre les détails en avant",
       "Donner plus de poids visuel au titre qu’aux détails"
      ],
      "question": "Sur une affiche, quelle décision aide à établir une hiérarchie visuelle ?"
     },
     {
      "bonne": 1,
      "explication": "Une taille et un contraste suffisants rendent l’information plus facile à repérer. Le choix doit aussi rester cohérent avec l’ensemble de l’image.",
      "options": [
       "Réduire le texte pour faire tenir davantage d’informations",
       "Agrandir le texte principal et vérifier son contraste avec le fond",
       "Placer le texte important sur une zone très chargée",
       "Utiliser une couleur de texte presque identique au fond"
      ],
      "question": "Un texte essentiel est difficile à lire sur une affiche. Quelle amélioration est la plus pertinente ?"
     }
    ]
   },
   {
    "titre": "L’identité visuelle d’une organisation : logo, charte graphique, déclinaisons et supports",
    "resume": "L’identité visuelle permet de reconnaître une organisation et de distinguer ses communications. Le logo en est un signe central : il peut associer un nom, une forme ou un symbole, mais ne résume pas à lui seul toute l’identité. La charte graphique précise les règles d’usage, notamment les couleurs, les typographies, les variantes du logo et les marges à respecter. Les déclinaisons adaptent ces éléments à différents formats sans perdre leur cohérence. Une affiche, un document administratif, une page web ou un panneau sont des supports aux contraintes propres. Avant de produire, on identifie le public, le message, le contexte et les règles de lisibilité.",
    "notions": [
     {
      "definition": "Ensemble des éléments visuels et des règles qui permettent de reconnaître une organisation dans ses communications.",
      "terme": "Identité visuelle"
     },
     {
      "definition": "Signe graphique qui identifie une organisation. Il peut associer un nom, une forme ou un symbole.",
      "terme": "Logo"
     },
     {
      "definition": "Document de référence qui définit les règles d’utilisation des éléments visuels d’une organisation.",
      "terme": "Charte graphique"
     },
     {
      "definition": "Adaptation des éléments d’une identité visuelle à des formats ou des usages différents, en maintenant une cohérence.",
      "terme": "Déclinaison"
     },
     {
      "definition": "Média ou objet sur lequel une communication est présentée, par exemple une affiche, un document, une page web ou un panneau.",
      "terme": "Support de communication"
     }
    ],
    "flashcards": [
     {
      "recto": "À quoi sert l’identité visuelle d’une organisation ?",
      "verso": "À rendre ses communications reconnaissables et cohérentes auprès de ses publics."
     },
     {
      "recto": "Le logo suffit-il à représenter toute l’identité d’une organisation ?",
      "verso": "Non. Il est un signe important, mais l’identité visuelle comprend aussi d’autres éléments et leurs règles d’utilisation."
     },
     {
      "recto": "Que précise une charte graphique ?",
      "verso": "Les règles d’usage des éléments visuels, comme les couleurs, les typographies et les variantes du logo."
     },
     {
      "recto": "Que signifie décliner une identité visuelle ?",
      "verso": "Adapter ses éléments à différents formats ou supports tout en conservant une apparence cohérente."
     },
     {
      "recto": "Donne deux exemples de supports de communication.",
      "verso": "Une affiche et une page web. Un document administratif ou un panneau sont aussi des supports."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "La charte graphique fixe des règles d’usage pour que les communications restent reconnaissables et cohérentes. Elle peut préciser les couleurs, les typographies et les variantes du logo.",
      "options": [
       "Elle décrit uniquement les horaires de l’organisation",
       "Elle remplace tous les supports de communication",
       "Elle fixe les règles d’utilisation des éléments visuels",
       "Elle sert seulement à choisir le mobilier des locaux"
      ],
      "question": "Quel est le rôle principal d’une charte graphique ?"
     },
     {
      "bonne": 0,
      "explication": "La déclinaison adapte la présentation au format disponible, tout en conservant des éléments communs comme les couleurs ou la typographie.",
      "options": [
       "Adapter la mise en page au format en conservant les repères visuels de l’organisation",
       "Changer tous les éléments graphiques à chaque nouveau support",
       "Agrandir le logo jusqu’à ce qu’il occupe toute la page",
       "Supprimer les informations pour garder uniquement le logo"
      ],
      "question": "Une organisation veut reprendre son identité visuelle sur une affiche et sur un écran de téléphone. Que faut-il faire ?"
     },
     {
      "bonne": 3,
      "explication": "Le logo est un élément central, mais l’identité visuelle inclut aussi d’autres choix graphiques et leurs règles. Le logo, à lui seul, ne résume donc pas toute l’identité.",
      "options": [
       "Oui, car une organisation n’a besoin que d’un logo",
       "Oui, si le logo est imprimé en grand",
       "Non, car seul le nom écrit constitue une identité visuelle",
       "Non, car d’autres éléments et règles graphiques participent à l’identité"
      ],
      "question": "Le logo représente-t-il à lui seul toute l’identité visuelle d’une organisation ?"
     },
     {
      "bonne": 1,
      "explication": "Le public et le message influencent les choix de présentation. Il faut aussi tenir compte du contexte et des contraintes du support.",
      "options": [
       "Choisir d’abord une couleur au hasard",
       "Identifier le public, le message et les contraintes du support",
       "Copier la première affiche trouvée",
       "Décider que tous les supports doivent avoir exactement la même mise en page"
      ],
      "question": "Avant de créer un support de communication, quelle démarche est la plus utile ?"
     },
     {
      "bonne": 2,
      "explication": "Une affiche et une page web sont deux supports différents, avec des formats et des contraintes propres. Le document administratif et le panneau en sont aussi des exemples.",
      "options": [
       "Un message oral et une réunion",
       "Une couleur et une typographie",
       "Une affiche et une page web",
       "Un logo et une charte graphique"
      ],
      "question": "Quelle paire présente deux exemples de supports de communication ?"
     }
    ]
   },
   {
    "titre": "Design d’espace et d’objet : ergonomie, signalétique, matériaux et durabilité",
    "resume": "Le design d’espace organise un lieu pour répondre aux usages, tandis que le design d’objet améliore un produit et son utilisation. Dans les deux cas, l’ergonomie consiste à tenir compte des personnes, de leurs gestes, de leur confort et des contraintes de la situation. L’aménagement doit faciliter les déplacements et rendre les fonctions compréhensibles. La signalétique guide les usagers grâce à des signes, des mots et des repères cohérents, visibles et lisibles. Le choix des matériaux dépend de l’usage, de la sécurité, de l’entretien, du coût et de l’apparence. Une démarche durable privilégie, quand c’est pertinent, la robustesse, la réparation, le réemploi et la réduction des déchets.",
    "notions": [
     {
      "definition": "Prise en compte des personnes et de leurs usages pour concevoir un objet ou un espace adapté, confortable et compréhensible.",
      "terme": "Ergonomie"
     },
     {
      "definition": "Ensemble de signes, de mots et de repères qui aide les usagers à se déplacer et à trouver une information dans un lieu.",
      "terme": "Signalétique"
     },
     {
      "definition": "Matière utilisée pour fabriquer un objet ou aménager un espace. Son choix dépend de l’usage et des contraintes du projet.",
      "terme": "Matériau"
     },
     {
      "definition": "Organisation des déplacements et des passages dans un espace afin que les usagers puissent circuler et accéder aux différentes zones.",
      "terme": "Circulation"
     },
     {
      "definition": "Démarche qui cherche à limiter les impacts d’un objet ou d’un aménagement, par exemple en favorisant sa robustesse, sa réparation ou son réemploi.",
      "terme": "Durabilité"
     }
    ],
    "flashcards": [
     {
      "recto": "Que prend en compte l’ergonomie ?",
      "verso": "Les personnes, leurs gestes, leur confort et les contraintes de l’usage d’un objet ou d’un espace."
     },
     {
      "recto": "À quoi sert la signalétique ?",
      "verso": "À aider les usagers à se repérer et à trouver un lieu, un service ou une information."
     },
     {
      "recto": "Quels critères peuvent guider le choix d’un matériau ?",
      "verso": "L’usage prévu, la sécurité, l’entretien, le coût et l’apparence."
     },
     {
      "recto": "Cite deux façons de rendre une démarche de conception plus durable.",
      "verso": "Choisir un objet robuste et réparable, favoriser le réemploi ou réduire les déchets."
     },
     {
      "recto": "Pourquoi réfléchir aux déplacements dans un espace ?",
      "verso": "Pour faciliter la circulation des usagers et rendre les fonctions du lieu plus compréhensibles."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "L’ergonomie consiste à prendre en compte les personnes et leurs usages. Observer les gestes et les contraintes aide à concevoir un objet réellement adapté.",
      "options": [
       "Choisir uniquement la couleur de l’objet",
       "Observer les personnes qui utiliseront l’objet et leurs gestes",
       "Reproduire l’objet sans examiner son utilisation",
       "Choisir le matériau le plus brillant"
      ],
      "question": "Pour concevoir un objet facile à utiliser, quelle démarche relève de l’ergonomie ?"
     },
     {
      "bonne": 3,
      "explication": "La signalétique sert à orienter les usagers. Des mots et des signes visibles et cohérents peuvent les aider à trouver un service.",
      "options": [
       "Placer des éléments décoratifs sans fonction de repérage",
       "Changer de code graphique à chaque panneau",
       "Masquer les indications pour préserver les murs",
       "Installer des indications visibles qui orientent vers les services"
      ],
      "question": "Dans un bâtiment, quel choix répond le mieux au rôle de la signalétique ?"
     },
     {
      "bonne": 0,
      "explication": "Le choix du matériau doit tenir compte de l’utilisation réelle de l’objet, ainsi que de critères comme la sécurité et l’entretien.",
      "options": [
       "Comparer les matériaux selon l’usage, la sécurité et l’entretien",
       "Choisir toujours le matériau le moins cher",
       "Choisir uniquement selon la couleur",
       "Utiliser le même matériau pour tous les objets"
      ],
      "question": "Comment choisir un matériau adapté pour un objet destiné à être utilisé souvent ?"
     },
     {
      "bonne": 2,
      "explication": "Un objet durable peut rester utile plus longtemps s’il est robuste et réparable. Le réemploi peut aussi éviter de produire des déchets inutiles.",
      "options": [
       "Remplacer l’objet dès qu’il change légèrement d’apparence",
       "Privilégier un objet impossible à réparer",
       "Concevoir un objet robuste et facile à réparer",
       "Ajouter des éléments jetables sans tenir compte de leur usage"
      ],
      "question": "Quel choix s’inscrit le mieux dans une démarche de conception durable ?"
     },
     {
      "bonne": 1,
      "explication": "Une circulation bien pensée facilite les déplacements et l’accès aux différentes zones. Le projet doit tenir compte des usages du lieu.",
      "options": [
       "Placer les meubles au centre des passages",
       "Organiser les passages pour que les usagers puissent circuler facilement",
       "Multiplier les obstacles pour séparer les zones",
       "Réserver les passages aux seuls objets de décoration"
      ],
      "question": "Lors de l’aménagement d’un espace d’accueil, quel choix favorise une circulation compréhensible ?"
     }
    ]
   }
  ]
 },
 {
  "id": "pse",
  "nom": "PSE",
  "sigle": "PSE",
  "sousTitre": "Prévention Santé Environnement",
  "desc": "Risques professionnels, addictions, santé et environnement.",
  "priorite": false,
  "chapitres": [
   {
    "titre": "Travail et santé : prévenir les risques professionnels",
    "resume": "Dans les métiers administratifs, les risques existent aussi : écran et posture maintenue peuvent provoquer fatigue visuelle et TMS ; gestes répétitifs ou port de charges ajoutent des contraintes. Les produits d’entretien peuvent irriter la peau ou les voies respiratoires : lire l’étiquette, respecter le dosage et ne jamais mélanger des produits. L’employeur évalue les risques dans le document unique d’évaluation des risques professionnels (DUERP) et met en place des mesures de prévention. Il faut privilégier la suppression du danger puis les protections collectives et l’organisation du travail ; les équipements individuels complètent ces mesures. Signaler tôt douleurs ou situations dangereuses aide à agir avant un accident ou une aggravation.",
    "notions": [
     {
      "definition": "Possibilité qu’une situation de travail entraîne une atteinte à la santé ou à la sécurité.",
      "terme": "Risque professionnel"
     },
     {
      "definition": "Troubles pouvant toucher les muscles, les tendons ou les nerfs, souvent favorisés par des gestes répétitifs ou des postures contraignantes.",
      "terme": "TMS"
     },
     {
      "definition": "Document dans lequel l’employeur consigne l’évaluation des risques professionnels et les actions de prévention à mener.",
      "terme": "DUERP"
     },
     {
      "definition": "Mesure qui protège plusieurs personnes ou réduit le risque à la source, par exemple un dispositif de captage ou un aménagement des postes.",
      "terme": "Protection collective"
     },
     {
      "definition": "Équipement porté ou tenu par une personne pour la protéger contre un ou plusieurs risques, comme des gants ou des lunettes adaptés.",
      "terme": "EPI"
     },
     {
      "definition": "Substance ou mélange pouvant présenter un danger pour la santé ou la sécurité, signalé notamment par une étiquette et des pictogrammes.",
      "terme": "Produit chimique dangereux"
     }
    ],
    "flashcards": [
     {
      "recto": "Que signifie « risque professionnel » ?",
      "verso": "C’est la possibilité qu’une situation de travail cause un dommage à la santé ou à la sécurité d’un salarié."
     },
     {
      "recto": "Que sont les TMS ?",
      "verso": "Les troubles musculosquelettiques touchent notamment les muscles, les tendons ou les nerfs. Des gestes répétitifs, des efforts ou des postures maintenues peuvent y contribuer."
     },
     {
      "recto": "Que faire avant d’utiliser un produit d’entretien ?",
      "verso": "Lire l’étiquette, respecter les consignes et le dosage, porter les protections nécessaires et ne jamais mélanger des produits."
     },
     {
      "recto": "À quoi sert le DUERP ?",
      "verso": "Le document unique d’évaluation des risques professionnels recense les risques évalués par l’employeur et contribue à définir des actions de prévention."
     },
     {
      "recto": "Quelle est la priorité en prévention des risques ?",
      "verso": "Supprimer le danger si possible, puis réduire l’exposition, notamment par des protections collectives et une organisation adaptée. Les EPI complètent les mesures de prévention."
     }
    ],
    "quiz": [
     {
      "bonne": 0,
      "explication": "La prévention cherche d’abord à supprimer le danger ou à réduire l’exposition. Les protections et les consignes viennent compléter cette démarche.",
      "options": [
       "Supprimer le danger ou réduire l’exposition",
       "Attendre qu’un accident se produise",
       "Laisser chaque salarié choisir seul sa méthode",
       "Remplacer toutes les mesures par des équipements individuels"
      ],
      "question": "Quel est l’objectif principal de la prévention des risques professionnels ?"
     },
     {
      "bonne": 1,
      "explication": "Des gestes répétés et des postures inconfortables maintenues peuvent favoriser des TMS. Aménager le poste et varier les tâches aide à réduire ces contraintes.",
      "options": [
       "Travailler dans une pièce bien éclairée",
       "Répéter un geste en gardant une posture contraignante",
       "Boire de l’eau pendant la journée",
       "Ranger les documents après leur utilisation"
      ],
      "question": "Quelle situation peut favoriser l’apparition de TMS dans un travail administratif ?"
     },
     {
      "bonne": 2,
      "explication": "Mélanger des produits peut provoquer une réaction dangereuse, notamment des émanations nocives. Il faut suivre les consignes de l’étiquette et ne pas faire de mélanges.",
      "options": [
       "Transvaser le produit dans une bouteille sans étiquette",
       "Utiliser une dose plus forte que celle indiquée",
       "Ne jamais mélanger des produits d’entretien",
       "Ranger le produit près des aliments"
      ],
      "question": "Quelle règle faut-il respecter lors de l’utilisation de produits d’entretien ?"
     },
     {
      "bonne": 3,
      "explication": "Un dispositif de captage ou un aménagement protège plusieurs personnes ou réduit l’exposition à la source. C’est une protection collective.",
      "options": [
       "Des gants adaptés à un produit",
       "Une paire de lunettes de protection",
       "Une consigne demandant à chacun de faire attention",
       "Un dispositif de captage des vapeurs à la source"
      ],
      "question": "Quel exemple correspond à une protection collective ?"
     },
     {
      "bonne": 1,
      "explication": "Signaler rapidement une douleur ou une situation dangereuse permet de rechercher une solution avant une aggravation ou un accident. Le salarié peut aussi solliciter le service de prévention et de santé au travail.",
      "options": [
       "Attendre plusieurs semaines pour voir si la situation disparaît",
       "Signaler la situation à son responsable et demander conseil si nécessaire",
       "Continuer sans rien changer et ne pas en parler",
       "Supprimer soi-même les protections du poste"
      ],
      "question": "Que faire si une tâche provoque des douleurs répétées ou semble dangereuse ?"
     }
    ]
   },
   {
    "titre": "Alcool, tabac et conduites addictives",
    "resume": "Alcool et tabac peuvent nuire à la santé et au travail. L’alcool altère vigilance, coordination et jugement ; à long terme il augmente notamment les risques de maladies du foie et de cancers. Le tabac favorise cancers et maladies cardiovasculaires et respiratoires. Une conduite addictive se repère par une perte de contrôle ou la poursuite de l’usage malgré ses conséquences. Au travail, être en état d’ivresse est interdit ; l’employeur organise la prévention et peut encadrer l’alcool selon les règles applicables. Fumer est interdit dans les lieux de travail fermés et couverts à usage collectif, sous réserve des exceptions prévues. En cas de difficulté, médecin traitant, médecin du travail, CSAPA ou services d’aide au sevrage peuvent accompagner sans jugement.",
    "notions": [
     {
      "definition": "Usage d’une substance ou pratique dont le contrôle devient difficile et qui se poursuit malgré des conséquences négatives.",
      "terme": "Conduite addictive"
     },
     {
      "definition": "État pouvant apparaître après une consommation d’alcool et altérer notamment la vigilance, la coordination et le jugement.",
      "terme": "Alcoolisation aiguë"
     },
     {
      "definition": "Inhalation involontaire de la fumée de tabac produite par d’autres personnes.",
      "terme": "Tabagisme passif"
     },
     {
      "definition": "Professionnel de santé au travail qui conseille sur la prévention et la santé au travail, dans le respect du secret médical.",
      "terme": "Médecin du travail"
     },
     {
      "definition": "Centre qui accueille et accompagne les personnes concernées par des conduites addictives ainsi que leur entourage.",
      "terme": "CSAPA"
     }
    ],
    "flashcards": [
     {
      "recto": "Quel effet l’alcool peut-il avoir à court terme sur le travail ?",
      "verso": "Il peut réduire la vigilance, ralentir les réactions et altérer la coordination et le jugement."
     },
     {
      "recto": "Quel est un signe possible de conduite addictive ?",
      "verso": "La difficulté à contrôler l’usage ou sa poursuite malgré des conséquences négatives."
     },
     {
      "recto": "Où est-il interdit de fumer au travail ?",
      "verso": "Dans les lieux de travail fermés et couverts à usage collectif, sous réserve des exceptions réglementées."
     },
     {
      "recto": "À qui une personne peut-elle parler d’une difficulté liée à l’alcool ou au tabac ?",
      "verso": "Elle peut s’adresser, par exemple, à son médecin traitant, au médecin du travail, à un CSAPA ou à un service d’aide au sevrage."
     },
     {
      "recto": "Quel est le rôle d’un CSAPA ?",
      "verso": "Un centre de soins, d’accompagnement et de prévention en addictologie propose un accueil et un accompagnement pour les personnes concernées par une addiction et leur entourage."
     }
    ],
    "quiz": [
     {
      "bonne": 2,
      "explication": "L’alcool peut altérer rapidement les capacités nécessaires pour travailler en sécurité, notamment l’attention, la coordination et la rapidité de réaction.",
      "options": [
       "Il améliore toujours la concentration",
       "Il renforce la coordination",
       "Il peut réduire la vigilance et ralentir les réactions",
       "Il n’a d’effet que sur le sommeil"
      ],
      "question": "Quelle conséquence l’alcool peut-il avoir à court terme au travail ?"
     },
     {
      "bonne": 0,
      "explication": "La consommation de tabac est interdite dans les lieux de travail fermés et couverts à usage collectif, sous réserve des espaces et exceptions prévus par la réglementation.",
      "options": [
       "Dans les lieux de travail fermés et couverts à usage collectif",
       "Uniquement dans les véhicules personnels",
       "Uniquement à proximité des produits chimiques",
       "Dans aucun lieu de travail"
      ],
      "question": "Quelle règle générale s’applique au tabac dans les lieux de travail ?"
     },
     {
      "bonne": 3,
      "explication": "La difficulté à contrôler l’usage et sa poursuite malgré ses conséquences peuvent signaler une conduite addictive. Il ne s’agit pas de poser soi-même un diagnostic.",
      "options": [
       "Le fait d’avoir déjà essayé une substance",
       "Le fait d’en parler à un professionnel de santé",
       "Le fait de refuser une consommation proposée",
       "La poursuite de l’usage malgré des conséquences négatives et une perte de contrôle"
      ],
      "question": "Quel élément peut caractériser une conduite addictive ?"
     },
     {
      "bonne": 1,
      "explication": "Un médecin traitant ou un CSAPA peut écouter, évaluer la situation et proposer un accompagnement adapté. Le médecin du travail peut également être sollicité pour les questions liées au travail.",
      "options": [
       "Un collègue chargé de poser un diagnostic",
       "Un médecin traitant ou un CSAPA",
       "Un réseau social sans professionnel",
       "Personne : il faut gérer seul la difficulté"
      ],
      "question": "Vers qui une personne peut-elle se tourner pour être accompagnée face à une addiction ?"
     },
     {
      "bonne": 2,
      "explication": "Une personne dont l’état semble altéré ne doit pas poursuivre une tâche présentant un risque. Il faut alerter le responsable et agir pour éviter qu’elle-même ou autrui soit exposé à un danger.",
      "options": [
       "Lui confier une tâche nécessitant davantage de vigilance",
       "Ne rien faire pour respecter sa vie privée",
       "Alerter le responsable et éviter la poursuite d’une tâche dangereuse",
       "Lui demander de rentrer seule en conduisant"
      ],
      "question": "Quelle réaction est la plus adaptée si un collègue semble ne pas pouvoir travailler en sécurité ?"
     }
    ]
   },
   {
    "titre": "Santé et environnement",
    "resume": "Une alimentation favorable à la santé est variée, équilibrée et adaptée aux besoins : privilégier aliments peu transformés, fruits et légumes, et boire de l’eau aide à couvrir les besoins. L’activité physique régulière améliore le bien-être et réduit les effets de la sédentarité ; marcher et interrompre les longues périodes assises sont des gestes accessibles. La santé dépend aussi de l’environnement : produire, transporter et jeter les aliments consomme des ressources et génère des émissions. Planifier les repas, conserver correctement les aliments et utiliser les restes limite le gaspillage. Trier les déchets selon les consignes locales permet leur traitement adapté. Le développement durable cherche à concilier protection de l’environnement, progrès social et activité économique, aujourd’hui et pour les générations futures.",
    "notions": [
     {
      "definition": "Façon de manger variée et adaptée aux besoins, qui contribue à couvrir les besoins du corps et à préserver la santé.",
      "terme": "Alimentation équilibrée"
     },
     {
      "definition": "Mouvements du corps qui mobilisent les muscles et augmentent la dépense d’énergie.",
      "terme": "Activité physique"
     },
     {
      "definition": "Temps passé éveillé en position assise ou allongée avec une faible dépense d’énergie.",
      "terme": "Sédentarité"
     },
     {
      "definition": "Aliments destinés à la consommation qui sont jetés ou perdus au lieu d’être consommés.",
      "terme": "Gaspillage alimentaire"
     },
     {
      "definition": "Démarche qui vise à répondre aux besoins actuels tout en préservant les possibilités des générations futures.",
      "terme": "Développement durable"
     },
     {
      "definition": "Séparation des déchets selon leur nature et les consignes locales afin de permettre leur collecte et leur traitement adaptés.",
      "terme": "Tri des déchets"
     }
    ],
    "flashcards": [
     {
      "recto": "Quels choix simples peuvent contribuer à une alimentation favorable à la santé ?",
      "verso": "Varier les aliments, privilégier notamment les fruits et légumes et les aliments peu transformés, et boire de l’eau."
     },
     {
      "recto": "Pourquoi interrompre les longues périodes assises ?",
      "verso": "Cela réduit le temps passé en position sédentaire. Se lever, marcher ou bouger régulièrement sont des gestes accessibles."
     },
     {
      "recto": "Comment limiter le gaspillage alimentaire ?",
      "verso": "Planifier les repas, acheter selon ses besoins, conserver correctement les aliments et utiliser les restes."
     },
     {
      "recto": "Comment trier ses déchets correctement ?",
      "verso": "En suivant les consignes de tri locales, qui indiquent les déchets acceptés dans chaque collecte."
     },
     {
      "recto": "Quelles dimensions le développement durable cherche-t-il à concilier ?",
      "verso": "La protection de l’environnement, le progrès social et l’activité économique, dans la durée."
     }
    ],
    "quiz": [
     {
      "bonne": 1,
      "explication": "Varier les aliments, privilégier des aliments peu transformés et boire de l’eau sont des repères simples pour une alimentation favorable à la santé.",
      "options": [
       "Supprimer une famille entière d’aliments sans avis professionnel",
       "Varier les aliments et boire de l’eau",
       "Remplacer tous les repas par des boissons sucrées",
       "Ne manger que les aliments les plus faciles à préparer"
      ],
      "question": "Quel choix correspond à une habitude alimentaire favorable à la santé ?"
     },
     {
      "bonne": 3,
      "explication": "Bouger régulièrement et interrompre les périodes assises limitent le temps de sédentarité. Une activité physique peut aussi être intégrée à des déplacements ou à des tâches quotidiennes.",
      "options": [
       "Rester assis sans interruption dès que possible",
       "Réserver tout mouvement aux jours de congé",
       "Remplacer le sommeil par une activité intense",
       "Se lever et marcher régulièrement au cours de la journée"
      ],
      "question": "Quel geste aide à réduire la sédentarité ?"
     },
     {
      "bonne": 0,
      "explication": "Prévoir les repas, conserver les aliments correctement et réutiliser les restes aide à éviter de jeter des aliments encore consommables.",
      "options": [
       "Planifier les repas et utiliser les restes",
       "Acheter systématiquement plus que nécessaire",
       "Jeter les aliments dès qu’un repas est terminé",
       "Ne pas vérifier les aliments déjà disponibles"
      ],
      "question": "Quelle action contribue à limiter le gaspillage alimentaire ?"
     },
     {
      "bonne": 2,
      "explication": "Les consignes de tri peuvent varier selon les territoires. Il faut donc consulter les indications locales plutôt que supposer que tous les déchets vont dans la même collecte.",
      "options": [
       "Mettre tous les déchets dans la même poubelle",
       "Trier uniquement les déchets volumineux",
       "Suivre les consignes de tri locales",
       "Choisir une poubelle au hasard"
      ],
      "question": "Quelle est la bonne méthode pour trier ses déchets ?"
     },
     {
      "bonne": 1,
      "explication": "Le développement durable cherche à concilier les dimensions environnementale, sociale et économique, en tenant compte des besoins présents et futurs.",
      "options": [
       "Développer l’économie sans tenir compte de ses conséquences",
       "Concilier environnement, progrès social et activité économique",
       "Protéger uniquement les ressources naturelles",
       "Répondre aux besoins présents sans considérer l’avenir"
      ],
      "question": "Quelle idée correspond au développement durable ?"
     }
    ]
   }
  ]
 }
];

const index = new Map(MATIERES.map(function (m) { return [m.id, m]; }));

export function getMatiere(id) {
  return index.get(String(id || '')) || null;
}

export function toutesLesCartes(matiereId) {
  const liste = [];
  MATIERES.forEach(function (m) {
    if (matiereId && m.id !== matiereId) return;
    m.chapitres.forEach(function (c, ci) {
      c.flashcards.forEach(function (f, fi) {
        liste.push({ uid: m.id + ':' + ci + ':' + fi, matiereId: m.id, matiere: m.nom, chapitre: ci, titre: c.titre, recto: f.recto, verso: f.verso });
      });
    });
  });
  return liste;
}

export function toutesLesQuestions(matiereId) {
  const liste = [];
  MATIERES.forEach(function (m) {
    if (matiereId && m.id !== matiereId) return;
    m.chapitres.forEach(function (c, ci) {
      c.quiz.forEach(function (q, qi) {
        liste.push({ uid: m.id + ':' + ci + ':' + qi, matiereId: m.id, matiere: m.nom, chapitre: ci, titre: c.titre, question: q.question, options: q.options, bonne: q.bonne, explication: q.explication });
      });
    });
  });
  return liste;
}

export function recherche(terme) {
  const q = String(terme || '').toLowerCase().trim();
  if (q.length < 2) return [];
  const out = [];
  const push = function (type, matiere, titre, snippet, href) {
    out.push({ type: type, matiere: matiere, titre: titre, snippet: snippet.slice(0, 110), href: href });
  };
  MATIERES.forEach(function (m) {
    if (m.nom.toLowerCase().indexOf(q) !== -1) push('Matière', m.nom, m.nom, m.desc, '#/matiere/' + m.id);
    m.chapitres.forEach(function (c, ci) {
      const base = '#/chapitre/' + m.id + '/' + ci;
      if (c.titre.toLowerCase().indexOf(q) !== -1 || c.resume.toLowerCase().indexOf(q) !== -1) push('Fiche', m.nom, c.titre, c.resume, base);
      c.notions.forEach(function (n) {
        if ((n.terme + ' ' + n.definition).toLowerCase().indexOf(q) !== -1) push('Notion', m.nom, n.terme, n.definition, base);
      });
      const fc = c.flashcards.findIndex(function (f) { return (f.recto + ' ' + f.verso).toLowerCase().indexOf(q) !== -1; });
      if (fc !== -1) push('Carte', m.nom, c.flashcards[fc].recto, c.flashcards[fc].verso, '#/cartes/' + m.id + '/' + ci);
      const qz = c.quiz.findIndex(function (x) { return (x.question + ' ' + x.options.join(' ') + ' ' + x.explication).toLowerCase().indexOf(q) !== -1; });
      if (qz !== -1) push('Question', m.nom, c.quiz[qz].question, c.quiz[qz].explication, '#/quiz/' + m.id + '/' + ci);
    });
  });
  return out.slice(0, 24);
}
