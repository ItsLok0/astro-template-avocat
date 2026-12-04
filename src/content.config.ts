// Collections de contenu. Contenu 100 % fictif.
// Un champ obligatoire manquant ou mal typé fait échouer `npm run build` avec le nom du fichier et du champ.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Domaines d'intervention : un fichier Markdown par domaine (le corps = présentation détaillée).
const domaines = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/domaines' }),
  schema: z.object({
    title: z.string().min(1, 'Le titre est obligatoire'),
    summary: z.string().min(1, 'Le résumé (carte d’accueil) est obligatoire').max(200, '200 caractères maximum'),
    order: z.number().int().positive(), // 1 = premier affiché
    questions: z.array(z.string()).default([]), // « Que cherchez-vous ? » : situations courantes
  }),
});

// Honoraires : un fichier JSON par formule.
const honoraires = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/honoraires' }),
  schema: z.object({
    title: z.string().min(1),
    price: z.string().min(1), // texte libre : « 90 € HT / heure », « Sur devis »…
    description: z.string().min(1),
    includes: z.array(z.string()).default([]),
    order: z.number().int().positive(),
  }),
});

// Équipe : un fichier Markdown par personne (le corps = biographie).
const equipe = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/equipe' }),
  schema: z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    specialties: z.array(z.string()).default([]),
    order: z.number().int().positive(),
  }),
});

export const collections = { domaines, honoraires, equipe };
