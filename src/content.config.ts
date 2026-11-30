import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// A category can be written as a single string ("Minolta XD7") or an array
// of strings (["Minolta XD7", "Canon AE-1"]) when there's more than one —
// either way it's normalized to an array for rendering.
const equipmentCategory = z
  .union([z.string(), z.array(z.string())])
  .transform((value) => (Array.isArray(value) ? value : [value]));

const photography = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/photography" }),
  schema: z.object({
    // Display order: highest number is shown first (top of the page/menu).
    // Not named "id" because Astro treats a data field called "id" as the
    // entry's URL id and would break the album routes.
    order: z.number(),
    title: z.string(),
    description: z.string(),
    location: z.string(),
    // Pins on the globe page. Same name in several albums = one shared pin.
    places: z
      .array(
        z.object({
          name: z.string(),
          lat: z.number().min(-90).max(90),
          lon: z.number().min(-180).max(180),
        })
      )
      .default([]),
    equipment: z.object({
      camera: equipmentCategory,
      film: equipmentCategory,
      lens: equipmentCategory,
    }),
    coverImage: z.string(),
    photos: z.array(
      z.object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
      })
    ),
  }),
});

export const collections = { photography };
