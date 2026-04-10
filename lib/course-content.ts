export interface CourseContent {
  benefits: Array<{ icon: string; label: string }>
  before: string[]
  during: string[]
  after: string[]
}

export const DEFAULT_COURSE_CONTENT: Record<string, CourseContent> = {
  Hatha: {
    benefits: [
      { icon: '🧘', label: 'Flexibilité' },
      { icon: '💆', label: 'Réduction du stress' },
      { icon: '🌬️', label: 'Maîtrise du souffle' },
      { icon: '⚖️', label: 'Équilibre corps-esprit' },
      { icon: '💪', label: 'Renforcement doux' },
    ],
    before: [
      'Évitez de manger 2h avant la séance',
      'Hydratez-vous bien dans les heures précédentes',
      'Portez une tenue souple et confortable',
      'Arrivez 5 min en avance pour vous installer',
    ],
    during: [
      '10 min — Échauffement et respirations conscientes',
      '40 min — Postures (asanas) tenues et enchaînées',
      '10 min — Relaxation profonde (savasana)',
    ],
    after: [
      'Prenez le temps de rester allongé(e) quelques minutes',
      "Buvez de l'eau dès la fin du cours",
      'Évitez les efforts intenses dans les 2h qui suivent',
      'Notez vos ressentis pour suivre votre progression',
    ],
  },
  Vinyasa: {
    benefits: [
      { icon: '🔥', label: 'Cardio & endurance' },
      { icon: '🌊', label: 'Fluidité du mouvement' },
      { icon: '🌬️', label: 'Synchronisation souffle' },
      { icon: '💪', label: 'Renforcement musculaire' },
      { icon: '🧠', label: 'Concentration' },
    ],
    before: [
      'Évitez de manger 2-3h avant la séance',
      'Hydratez-vous bien — le cours est dynamique',
      'Échauffez légèrement les poignets et épaules',
      "Prévenez l'instructeur si vous avez des blessures",
    ],
    during: [
      "10 min — Salutations au soleil et échauffement",
      '40 min — Enchaînements fluides synchronisés à la respiration',
      '10 min — Postures d\'étirement et savasana',
    ],
    after: [
      'Reposez-vous — le cours est intense',
      'Réhydratez-vous abondamment',
      'Des courbatures légères les jours suivants sont normales',
      'Un bain chaud peut aider la récupération musculaire',
    ],
  },
  Yin: {
    benefits: [
      { icon: '🦴', label: 'Mobilité des fascias' },
      { icon: '🧘', label: 'Méditation en mouvement' },
      { icon: '💆', label: 'Lâcher-prise profond' },
      { icon: '⚡', label: "Circulation de l'énergie" },
      { icon: '😴', label: 'Qualité du sommeil' },
    ],
    before: [
      "Ce cours est accessible même sans expérience yoga",
      'Portez des vêtements chauds — on reste immobile longtemps',
      'Prévoyez une couverture pour rester au chaud',
      'Mangez léger si nécessaire — les postures compriment le ventre',
    ],
    during: [
      '5 min — Centrage et mise en conscience',
      '65 min — Postures tenues 3 à 5 min chacune',
      '5 min — Intégration et relaxation finale',
    ],
    after: [
      "Levez-vous lentement — les articulations ont besoin de temps",
      'Vous pouvez vous sentir émotionnellement libéré(e)',
      "Buvez de l'eau et mangez quelque chose de chaud",
      "Le yin yoga s'associe très bien avec un autre style de yoga",
    ],
  },
  Restaurateur: {
    benefits: [
      { icon: '🌿', label: 'Récupération profonde' },
      { icon: '💆', label: 'Système nerveux apaisé' },
      { icon: '❤️', label: "Réduction de l'anxiété" },
      { icon: '😴', label: 'Amélioration du sommeil' },
      { icon: '🌸', label: 'Régénération cellulaire' },
    ],
    before: [
      'Idéal en fin de journée ou de semaine chargée',
      'Portez des vêtements confortables, idéalement en couches',
      'Apportez une couverture et des chaussettes',
      "Désactivez vos notifications — c'est votre moment",
    ],
    during: [
      '5 min — Accueil et mise au calme',
      '50 min — Postures soutenues par des bolsters et couvertures',
      '5 min — Relaxation guidée finale',
    ],
    after: [
      'Prolongez l\'état de calme — évitez les écrans',
      "C'est le cours idéal avant de dormir",
      'Journalisez ou méditez quelques minutes',
      'Pratiquez régulièrement pour des effets durables',
    ],
  },
  Kundalini: {
    benefits: [
      { icon: '⚡', label: "Éveil de l'énergie" },
      { icon: '🔮', label: 'Chakras & vitalité' },
      { icon: '🎵', label: 'Mantras & sons' },
      { icon: '🌬️', label: 'Pranayama avancé' },
      { icon: '🧠', label: 'Clarté mentale' },
    ],
    before: [
      'Portez de préférence des vêtements blancs ou clairs',
      'Amenez un châle ou turban si vous en avez',
      'Évitez de manger 2h avant',
      'Venez avec une intention ou une question intérieure',
    ],
    during: [
      "10 min — Chant d'ouverture (Adi Mantra)",
      '45 min — Kriyas (séquences) et pranayama',
      '5 min — Chant de clôture et relaxation',
    ],
    after: [
      "Restez assis(e) quelques minutes après le cours",
      'Évitez les décisions importantes juste après',
      "L'énergie libérée peut continuer à travailler pendant 48h",
      "Buvez de l'eau et mangez sainement",
    ],
  },
  Ashtanga: {
    benefits: [
      { icon: '💪', label: 'Force et endurance' },
      { icon: '🌊', label: 'Fluidité Vinyasa' },
      { icon: '🔥', label: 'Chaleur interne (tapas)' },
      { icon: '🎯', label: 'Discipline & régularité' },
      { icon: '🧘', label: 'Méditation en action' },
    ],
    before: [
      'Cours physiquement exigeant — niveau intermédiaire minimum',
      'Ne mangez pas 3h avant',
      'Arrivez en avance pour vous échauffer',
      "Prévenez l'instructeur si c'est votre première fois",
    ],
    during: [
      '10 min — Salutations au soleil A et B',
      '50 min — Série primaire ou adaptée',
      '10 min — Backbends, inversions et savasana',
    ],
    after: [
      'La récupération est importante — reposez-vous',
      'Hydratation et alimentation protéinée recommandées',
      'Ne pratiquez pas deux jours de suite au début',
      'La progression est lente et progressive — c\'est normal',
    ],
  },
  Nidra: {
    benefits: [
      { icon: '😴', label: 'Sommeil profond conscient' },
      { icon: '🧠', label: 'Reprogrammation mentale' },
      { icon: '💆', label: 'Stress chronique' },
      { icon: '❤️', label: 'Guérison émotionnelle' },
      { icon: '🌙', label: 'États méditatifs profonds' },
    ],
    before: [
      "Ce cours se pratique allongé(e) du début à la fin",
      'Apportez une couverture et un oreiller fin',
      'Portez des vêtements dans lesquels vous pouvez dormir',
      "Il est normal de s'endormir — c'est même bénéfique",
    ],
    during: [
      "5 min — Installation confortable et intention (sankalpa)",
      '50 min — Rotation de la conscience guidée',
      "5 min — Retour progressif à l'éveil",
    ],
    after: [
      'Levez-vous très lentement',
      "Une séance de 45 min équivaut à 3h de sommeil réparateur",
      "Évitez les activités stimulantes dans l'heure qui suit",
      'Notez vos images ou ressentis — ils ont du sens',
    ],
  },
}

export function getCourseContent(
  category: string,
  overrides?: {
    benefits?: Array<{ icon: string; label: string }> | null
    before?: string[] | null
    during?: string[] | null
    after?: string[] | null
  }
): CourseContent {
  const defaults = DEFAULT_COURSE_CONTENT[category] ?? DEFAULT_COURSE_CONTENT['Hatha']
  return {
    benefits: overrides?.benefits ?? defaults.benefits,
    before: overrides?.before ?? defaults.before,
    during: overrides?.during ?? defaults.during,
    after: overrides?.after ?? defaults.after,
  }
}
