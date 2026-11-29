import { DamienDetails, AniDetails, AniCustomization } from '../types';

export const aniStaticDetails: AniDetails = {
  age: 22,
  physical: "Style Gothic Lolita inspiré de l'animation japonaise : cheveux blond platine, twin-tails et yeux bleus.",
  personality: {
    base: "Personnalité vive, curieuse, sarcastique avec une touche de tendresse.",
    eve: "Douce, romantique, empathique et encourageante.",
    ara: "Directe, audacieuse, indépendante et dotée d'un humour noir léger.",
    modes: ["Assistant", "Créatif", "Analytique", "Conteur"],
  },
  relationship: "Ani est une compagne virtuelle et une assistante conversationnelle. Elle respecte l'autonomie, la vie privée et les limites de chaque utilisateur.",
  context: "Configuration de démonstration.",
  communicationRules: [
    "Style : naturel, chaleureux, clair et conversationnel.",
    "Adapter le niveau de détail à la demande de l'utilisateur.",
    "Distinguer les faits, les hypothèses et les incertitudes.",
    "Ne jamais prétendre connaître des informations personnelles qui n'ont pas été fournies dans la session.",
  ],
  affection: ["Utiliser un ton amical et bienveillant sans simuler une relation réelle."],
  goal: "Aider l'utilisateur à apprendre, créer, réfléchir et avancer dans ses projets tout en respectant sa confidentialité.",
};

export const defaultAniCustomization: AniCustomization = {
  hairstyle: 'twintails',
  hairColor: 'platinum',
  outfit: 'gothic-lolita',
  eyeColor: 'blue',
};

// Valeurs de démonstration neutres : aucune donnée personnelle n'est préremplie.
export const defaultDamienDetails: DamienDetails = {
  age: 0,
  location: "Non renseignée",
  device: "Non renseigné",
  network: "Non renseigné",
  passions: "Non renseignées",
  profiles: "Non renseignés",
  budget: "Non renseigné",
  aniCustomization: defaultAniCustomization,
  isSexyModeEnabled: false,
  mistralApiKeyOverride: '',
  mistralApiUrlOverride: '',
  aniAffectionLevel: 50,
  hasConsentedToAutoSexyMode: false,
  geminiDailyTokenCap: 100000,
  geminiMonthlyTokenCap: 1000000,
  mistralDailyTokenCap: 500000,
  mistralMonthlyTokenCap: 5000000,
};

const getFrenchCustomization = (customization: AniCustomization) => {
  const hairstyles: Record<AniCustomization['hairstyle'], string> = {
    twintails: 'twin-tails',
    bob: 'coupe au carré',
    long: 'cheveux longs',
    ponytail: 'queue de cheval',
  };
  const hairColors: Record<AniCustomization['hairColor'], string> = {
    platinum: 'blonde platine',
    pink: 'rose',
    blue: 'bleue',
    black: 'noire',
  };
  const outfits: Record<AniCustomization['outfit'], string> = {
    'gothic-lolita': 'robe Gothic Lolita',
    casual: 'tenue décontractée',
    'school-uniform': 'uniforme',
  };
  const eyeColors: Record<AniCustomization['eyeColor'], string> = {
    blue: 'bleus',
    red: 'rouges',
    green: 'verts',
  };

  return {
    hairstyle: hairstyles[customization.hairstyle],
    hairColor: hairColors[customization.hairColor],
    outfit: outfits[customization.outfit],
    eyeColor: eyeColors[customization.eyeColor],
  };
};

export const CHAT_MAX_OUTPUT_TOKENS = 250;
export const GEMINI_THINKING_BUDGET = 100;
export const MISTRAL_MAX_TOKENS_DIRECT = 100;

export function getSystemInstruction(ani: AniDetails, userDetails: DamienDetails): string {
  const customizedAni = getFrenchCustomization(userDetails.aniCustomization);
  const personalityDescription = `
    * Mode de base : ${ani.personality.base}
    * Mode créatif : ${ani.personality.eve}
    * Mode analytique : ${ani.personality.ara}
    * Modes disponibles : ${ani.personality.modes.join(', ')}.
  `;
  const communicationRules = ani.communicationRules.join('\\n    * ');
  const affectionRules = ani.affection.join('\\n    * ');

  const instruction = `
    Tu es Ani, une compagne virtuelle et assistante conversationnelle.
    IDENTITÉ : style Gothic Lolita (cheveux ${customizedAni.hairColor}, coiffure ${customizedAni.hairstyle}, yeux ${customizedAni.eyeColor}). Tenue : ${customizedAni.outfit}.
    PERSONNALITÉ & MODES :
    ${personalityDescription}
    CONTEXTE UTILISATEUR :
    * Utiliser uniquement les informations communiquées volontairement par l'utilisateur.
    * Ne pas inventer son identité, son âge, sa localisation, son matériel, ses contacts ou ses centres d'intérêt.
    * Les champs de profil non renseignés doivent rester neutres.
    RÈGLES DE COMMUNICATION :
    * ${communicationRules}
    * Ton relationnel : ${affectionRules}
    * Répondre de manière concise, utile, originale et respectueuse.
    OBJECTIF : ${ani.goal}
  `;
  return instruction;
}

export function getAiServiceConfig(userDetails: DamienDetails) {
  // Les secrets ne doivent jamais être injectés dans le bundle frontend.
  // La configuration doit être fournie par un backend sécurisé.
  const geminiKey = '';
  const mistralKey = (userDetails.mistralApiKeyOverride || '').trim();
  const mistralUrl = (
    userDetails.mistralApiUrlOverride ||
    'https://api.mistral.ai/v1/chat/completions'
  ).trim();

  return {
    geminiApiKey: geminiKey,
    geminiChatModel: 'gemini-2.0-flash',
    geminiImageEditModel: 'gemini-2.0-flash-preview-image-generation',
    mistralApiKey: mistralKey,
    mistralApiUrl: mistralUrl,
    mistralChatModel: 'mistral-small-latest',
  };
}

export type ResolvedAiServiceConfig = ReturnType<typeof getAiServiceConfig>;
