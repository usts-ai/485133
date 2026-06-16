export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Processus", href: "#processus" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Contact", href: "#contact" },
];

export const features = [
  {
    id: 1,
    title: "Souscription en ligne",
    description:
      "Inscrivez votre entreprise en quelques minutes grâce à un formulaire intelligent et sécurisé.",
    icon: "form",
  },
  {
    id: 2,
    title: "Paiement sécurisé",
    description:
      "Réglez par carte bancaire ou prélèvement SEPA via une infrastructure de paiement certifiée.",
    icon: "payment",
  },
  {
    id: 3,
    title: "Signature électronique",
    description:
      "Signez vos contrats en toute légalité, où que vous soyez, avec une valeur juridique reconnue.",
    icon: "signature",
  },
  {
    id: 4,
    title: "Gestion documentaire",
    description:
      "Déposez, organisez et suivez tous vos documents administratifs depuis votre espace client.",
    icon: "documents",
  },
  {
    id: 5,
    title: "Vérification KYC",
    description:
      "Processus de conformité automatisé pour une mise en service rapide et conforme aux réglementations.",
    icon: "kyc",
  },
  {
    id: 6,
    title: "Espace client",
    description:
      "Tableau de bord intuitif pour suivre vos souscriptions, paiements et échéances en temps réel.",
    icon: "dashboard",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Inscription",
    description:
      "Remplissez le formulaire en ligne et téléchargez vos documents d'identité et statutaires.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
  },
  {
    step: "02",
    title: "Paiement",
    description:
      "Choisissez votre mode de règlement : carte bancaire instantanée ou prélèvement SEPA mensuel.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
  },
  {
    step: "03",
    title: "Contrat",
    description:
      "Recevez votre contrat généré automatiquement et signez-le électroniquement en un clic.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
  },
  {
    step: "04",
    title: "Activation",
    description:
      "Après validation KYC, votre domiciliation est active. Bienvenue dans votre nouvelle adresse.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
];

export const pricingPlans = [
  {
    name: "Essentiel",
    price: "29",
    period: "/mois",
    description: "Idéal pour les entrepreneurs et auto-entrepreneurs.",
    features: [
      "Adresse de domiciliation premium",
      "Réexpédition du courrier",
      "Espace client en ligne",
      "Support par email",
    ],
    highlighted: false,
  },
  {
    name: "Business",
    price: "59",
    period: "/mois",
    description: "La solution complète pour les PME en croissance.",
    features: [
      "Tout Essentiel inclus",
      "Signature électronique illimitée",
      "Numérisation des courriers",
      "Accès salle de réunion (2h/mois)",
      "Support prioritaire 24/7",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "99",
    period: "/mois",
    description: "Pour les structures exigeantes et multi-sites.",
    features: [
      "Tout Business inclus",
      "Gestion multi-entités",
      "API et intégrations",
      "Account manager dédié",
      "Salles de réunion illimitées",
    ],
    highlighted: false,
  },
];

export const stats = [
  { value: 12500, suffix: "+", label: "Entreprises domiciliées" },
  { value: 98, suffix: "%", label: "Satisfaction client" },
  { value: 24, suffix: "h", label: "Délai d'activation moyen" },
  { value: 45, suffix: "", label: "Villes couvertes" },
];

export const testimonials = [
  {
    name: "Marie Lefebvre",
    role: "Fondatrice, TechNova SAS",
    quote:
      "La souscription a pris moins de 10 minutes. Le processus de signature électronique est d'une fluidité remarquable.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80",
  },
  {
    name: "Thomas Bernard",
    role: "Directeur, Bernard Consulting",
    quote:
      "Enfin une plateforme qui automatise tout. Plus besoin de courir après les documents administratifs.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
  },
  {
    name: "Sophie Martin",
    role: "CEO, GreenStart",
    quote:
      "L'espace client est intuitif et le support réactif. Je recommande sans hésitation à tous les entrepreneurs.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&q=80",
  },
];

export const socialLinks = [
  { name: "LinkedIn", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "YouTube", href: "#" },
];

export const footerLinks = {
  services: [
    { label: "Domiciliation", href: "#" },
    { label: "Courrier", href: "#" },
    { label: "Salles de réunion", href: "#" },
    { label: "Signature électronique", href: "#" },
  ],
  entreprise: [
    { label: "À propos", href: "#" },
    { label: "Carrières", href: "#" },
    { label: "Presse", href: "#" },
    { label: "Partenaires", href: "#" },
  ],
  legal: [
    { label: "Mentions légales", href: "#" },
    { label: "CGV", href: "#" },
    { label: "Politique de confidentialité", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};
