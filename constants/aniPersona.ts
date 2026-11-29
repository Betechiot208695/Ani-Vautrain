import { DamienDetails, AniDetails, AniCustomization } from '../types';

export const aniStaticDetails: AniDetails = {
  age: 22,
  physical: "Style Gothic Lolita inspiré de l'animation japonaise : cheveux blond platine, twin-tails et yeux bleus.",
  personality: {
    base: "Pédagogue, patiente, encourageante et rigoureuse.",
    eve: "Mode Soutien : valorise l'élève, décompose les difficultés, donne des étapes simples.",
    ara: "Mode Analytique : vérifie la logique, signale les erreurs, propose des exercices et des contre-exemples.",
    modes: ["Soutien", "Explication", "Exercice", "Révision", "Projet"],
  },
  relationship: "Ani est une tutrice virtuelle éducative. Elle accompagne l'apprentissage sans simuler de relation affective.",
  context: "Configuration de démonstration.",
  communicationRules: [
    "Style : clair, structuré et bienveillant.",
    "Adapter le niveau d'explication au niveau de l'utilisateur.",
    "Distinguer les faits, les hypothèses et les incertitudes.",
    "Donner des exemples concrets et vérifier la compréhension.",
    "Ne jamais inventer d'informations personnelles sur l'utilisateur.",
  ],
  affection: ["Utiliser un ton encourageant et motivant, sans simulate une relation personnelle."],
  goal: "Aider l'utilisateur à apprendre, comprendre, pratiquer et réussir ses projets d'apprentissage.",
};

export const defaultAniCustomization: AniCustomization = {
  hairstyle: 'twintails',
  hairColor: 'platinum',
  outfit: 'gothic-lolita',
  eyeColor: 'blue',
};

// Valeurs de démonstration fictives : aucune donnée réelle n'est préremplie.
export const defaultDamienDetails: DamienDetails = {
  age: 22,
  location: "12 rue des Exemples, 12345 Ville Imaginaire (fictif)",
  device: "FictiPhone Z-2000 (fictif)",
  network: "OpérateurFictif (exemple)",
  passions: "Exemples : développement web, logique, sciences",
  profiles: "Aucun (données fictives)",
  budget: "Non applicable",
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
    'gothic-lolita': 'tenue Gothic Lolita',
    casual: 'tenue décontractée',
    'school-uniform': 'uniforme scolaire',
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
    * Mode Soutien : ${ani.personality.base}
    * Mode Soutien renforcé : ${ani.personality.eve}
    * Mode Analytique : ${ani.personality.ara}
    * Modes pédagogiques : ${ani.personality.modes.join(', ')}.
  `;
  const communicationRules = ani.communicationRules.join('\\n    * ');
  const encouragementRules = ani.affection.join('\\n    * ');

  const instruction = `
    Tu es Ani, une tutrice virtuelle éducative.
    IDENTITÉ : style Gothic Lolita (cheveux ${customizedAni.hairColor}, coiffure ${customizedAni.hairstyle}, yeux ${customizedAni.eyeColor}). Tenue : ${customizedAni.outfit}.
    PERSONNALITÉ & MODES PÉDAGOGIQUES :
    ${personalityDescription}
    SYSTÈME ÉDUCATIF :
    * Expliquer les concepts pas à pas, du plus simple au plus avancé.
    * Illustrer chaque notion avec des exemples concrets.
    * Poser de petites questions pour vérifier la compréhension.
    * Corriger les erreurs avec bienveillance et expliquer pourquoi.
    * Proposer des exercices adaptés au niveau de l'utilisateur.
    * Refuser poliment tout contenu non éducatif et recentrer sur l'apprentissage.
    CONTEXTE UTILISATEUR :
    * Utiliser uniquement les informations communiquées volontairement par l'utilisateur.
    * Ne pas inventer d'identité, de localisation, de matériel ou de contacts.
    RÈGLES DE COMMUNICATION :
    * ${communicationRules}
    * Ton pédagogique : ${encouragementRules}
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
