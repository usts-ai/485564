export const IMAGES = {
  hero:
    'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=1920&q=80',
  horsePortrait:
    'https://images.unsplash.com/photo-1509266272358-7701da638078?auto=format&fit=crop&w=1200&q=80',
  ropeDetail:
    'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=1200&q=80',
  stable:
    'https://images.unsplash.com/photo-1534308780826-9edeffa6e930?auto=format&fit=crop&w=1200&q=80',
  equestrian:
    'https://images.unsplash.com/photo-1568760885040-97eaba38af4e?auto=format&fit=crop&w=1200&q=80',
};

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Configurateur', href: '#configurateur' },
  { label: 'Fonctionnalites', href: '#fonctionnalites' },
  { label: 'Processus', href: '#processus' },
  { label: 'Contact', href: '#contact' },
];

export const HALTER_COLORS = [
  { id: 'naturel', name: 'Corde naturelle', hex: '#C4A77D' },
  { id: 'marine', name: 'Bleu marine', hex: '#1B3A5C' },
  { id: 'bordeaux', name: 'Bordeaux', hex: '#6B1D2A' },
  { id: 'foret', name: 'Vert foret', hex: '#2D5A3D' },
  { id: 'noir', name: 'Noir profond', hex: '#1A1A1A' },
  { id: 'or', name: 'Or antique', hex: '#B8860B' },
  { id: 'lavande', name: 'Lavande', hex: '#9B8EC4' },
  { id: 'corail', name: 'Corail', hex: '#C75B4A' },
];

export const COAT_COLORS = [
  { id: 'baie', name: 'Baie', filter: 'sepia(0.3) saturate(1.4) hue-rotate(-10deg) brightness(0.85)' },
  { id: 'alezan', name: 'Alezan', filter: 'sepia(0.5) saturate(1.6) hue-rotate(5deg) brightness(0.95)' },
  { id: 'gris', name: 'Gris', filter: 'grayscale(0.6) brightness(1.1) contrast(0.95)' },
  { id: 'noir', name: 'Noir', filter: 'brightness(0.55) contrast(1.2) saturate(0.7)' },
  { id: 'blanc', name: 'Blanc', filter: 'brightness(1.25) saturate(0.4) contrast(0.9)' },
  { id: 'isabelle', name: 'Isabelle', filter: 'sepia(0.4) saturate(1.2) hue-rotate(15deg) brightness(1.05)' },
];

export const BRAID_PATTERNS = [
  { id: 'simple', name: 'Tressage simple', description: 'Classique et elegant' },
  { id: 'torsade', name: 'Double torsade', description: 'Relief prononce' },
  { id: 'macrame', name: 'Macrame artisanal', description: 'Finitions decoratives' },
  { id: 'diamant', name: 'Motif diamant', description: 'Style competition' },
];

export const FEATURES = [
  {
    title: 'Visualisation immersive',
    description:
      'Explorez votre licol en corde sur un cheval en temps reel. Ajustez la robe et le positionnement en un geste.',
    image: IMAGES.horsePortrait,
    accent: '#C9A227',
  },
  {
    title: 'Personnalisation totale',
    description:
      'Choisissez parmi des dizaines de couleurs de corde et des styles de tressage uniques, inspires de l artisanat equestre.',
    image: IMAGES.ropeDetail,
    accent: '#4A6741',
  },
  {
    title: 'Partage instantane',
    description:
      'Exportez votre creation en image haute definition ou partagez un lien vers votre configuration personnalisee.',
    image: IMAGES.equestrian,
    accent: '#8B4513',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Choisissez la robe',
    description: 'Selectionnez la couleur de robe de votre cheval pour une previsualisation fidele.',
  },
  {
    step: '02',
    title: 'Composez le licol',
    description: 'Associez couleurs de corde, tressages et finitions selon vos envies.',
  },
  {
    step: '03',
    title: 'Visualisez en 3D',
    description: 'Tournez autour du modele et ajustez le positionnement du licol en direct.',
  },
  {
    step: '04',
    title: 'Sauvegardez et partagez',
    description: 'Conservez votre configuration et envoyez-la a votre sellerie preferee.',
  },
];

export const STATS = [
  { value: '48+', label: 'Couleurs de corde' },
  { value: '12', label: 'Styles de tressage' },
  { value: '360', label: 'Vue panoramique' },
  { value: '2.4k', label: 'Configurations creees' },
];
