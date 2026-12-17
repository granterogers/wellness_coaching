// Content collections (requirement 3.2): every required field is checked, so a missing piece fails the build.
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { readFileSync } from 'node:fs';
import { loadHome, homeLanguages, loadPages, pageLanguages } from './lib/copy';

const text = z.string().min(1);

const home = defineCollection({
  loader: async () => homeLanguages().map(loadHome),
  schema: z
    .object({
      lang: z.enum(['en', 'es']),
      status: z.enum(['draft', 'approved']).optional(),
      translation_status: z.enum(['draft', 'approved']).optional(),
      hero: z.object({ headline: text, subhead: text, primary: text, secondary: text, pacerHint: text }),
      recognition: z.object({ heading: text, lines: z.array(text).min(1), closing: z.string() }).nullable(),
      howIWork: z.object({ heading: text, items: z.array(z.object({ title: text, text })).min(1) }).nullable(),
      pillars: z.object({
        heading: text,
        intro: text,
        items: z.array(z.object({ id: text, name: text, description: text, practice: text, why: text, tryWidget: z.enum(['', 'pacer', 'bodyscan']), symbol: z.enum(['', 'moon', 'stones', 'wave', 'sun', 'orbit']) })).min(3).max(8),
      }),
      programme: z.object({
        heading: text,
        intro: text,
        phases: z.array(z.object({ label: text, num: text, name: text, text })).length(4),
        included: z.array(text).min(1),
        price: text,
      }),
      about: z.object({ heading: text, body: text, facts: z.array(text).min(1), link: text }),
      proof: z.object({ heading: text, items: z.array(z.object({ name: text, before: z.string(), did: z.string(), now: z.string(), quote: z.string(), linkedin: z.union([z.literal(''), z.url()]) })).max(3) }),
      faq: z.object({ heading: text, items: z.array(z.object({ q: text, a: text })).min(1) }),
      finalCta: z.object({ heading: text, body: z.string(), steps: z.array(z.object({ name: text, text })), primary: text, email: text, whatsapp: text })
        .refine((f) => f.body || f.steps.length, 'Final CTA needs a Body or steps'),
      footer: z.object({ disclaimer: text }),
    })
    .refine((d) => d.lang !== 'en' || d.status === 'approved', {
      message: 'content/en/home.md needs "status: approved" before the site can be built (requirement 1.3)',
    })
    .refine((d) => d.lang !== 'es' || !!d.translation_status, {
      message: 'content/es/home.md needs "translation_status: draft" or "approved" (requirement 3.6)',
    }),
});

const site = defineCollection({
  loader: async () => [{ id: 'site', ...JSON.parse(readFileSync('content/shared/site.json', 'utf8')) }],
  schema: z.object({
    name: text,
    email: z.union([z.literal(''), z.email()]), // empty = no email anywhere on the site (Grant, 10 Nov 2026)
    whatsapp: z.string().regex(/^\d*$/, 'WhatsApp number: digits only, with country code, e.g. 34603834206'),
    bookingUrl: z.union([z.literal(''), z.url()]),
    // Where the contact form posts (11.4), e.g. a Formspree form URL; the form shows only with this set and contactForm on
    formEndpoint: z.union([z.literal(''), z.url()]).default(''),
    analyticsId: z.string().default(''), // Umami website ID (2.15); empty = no visitor stats
    formAccessKey: z.string().default(''), // Web3Forms access key: public by design, it only lets the form send to Grant
    social: z.object({ facebook: z.url().optional(), instagram: z.url().optional(), linkedin: z.url().optional(), linkedinPersonal: z.url().optional(), researchgate: z.url(), googleMaps: z.url().optional() }),
    credentials: z.array(text),
    publications: z.object({ count: z.number(), journals: z.array(text), url: z.url() }),
    flags: z.object({
      freePractice: z.boolean(), voiceClip: z.boolean(), testimonials: z.boolean(),
      spanish: z.boolean(), contactForm: z.boolean(), indexing: z.boolean(), comingSoon: z.boolean().default(false),
    }),
  }),
});

const photos = defineCollection({
  loader: file('content/shared/photos.json'),
  schema: z.object({
    file: text,
    ratio: z.enum(['16/9', '4/5', '3/2', '1/1']),
    short: z.object({ en: text, es: text }),
    alt: z.object({ en: text, es: text }),
    brief: text,
    pillar: z.string().optional(),
  }),
});

const pages = defineCollection({
  loader: async () => pageLanguages().flatMap(loadPages),
  schema: z
    .object({
      lang: z.enum(['en', 'es']),
      page: text,
      status: z.enum(['draft', 'approved']).optional(),
      translation_status: z.enum(['draft', 'approved']).optional(),
      labels: z.record(z.string(), z.string()),
      sections: z.array(z.object({
        title: text, labels: z.record(z.string(), z.string()), paras: z.array(z.string()), list: z.array(z.string()),
        items: z.array(z.object({ title: text, text: z.string(), paras: z.array(z.string()) })),
      })),
    })
    .refine((d) => d.lang !== 'en' || d.status === 'approved', { message: 'content/en/pages.md needs "status: approved" (requirement 1.3)' })
    .refine((d) => !!d.labels['Page title'], { message: 'Every page in pages.md needs a **Page title:** line' }),
});

export const collections = { home, site, photos, pages };
