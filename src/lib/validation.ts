import { z } from 'zod';
import { categories, allowedPaths } from './content';
import { fields, type Field } from './fields';
const text = (max: number) => z.string().trim().normalize().max(max);
const optional = (max = 400) => text(max).optional();
function fieldSchema(field: Field): z.ZodType {
  if (field.kind === 'checkbox') return z.boolean().default(false);
  if (field.kind === 'select')
    return z
      .union([z.enum(field.options as [string, ...string[]]), z.literal('')])
      .optional();
  if (field.kind === 'number') {
    let number = (
      field.allowZero ? z.number().nonnegative() : z.number().positive()
    ).max(field.max ?? 10000000);
    if (field.integer) number = number.int();
    return z.preprocess(
      (v) =>
        v === '' || v === undefined
          ? undefined
          : typeof v === 'string' && v.trim() !== ''
            ? Number(v)
            : v,
      number.optional(),
    );
  }
  return optional();
}
const common = {
  submissionId: z.uuid(),
  name: text(120).min(2, 'Enter your name.'),
  email: text(254)
    .pipe(z.email())
    .transform((s) => s.toLowerCase()),
  phone: text(50)
    .refine(
      (v) => !v || /^[+\p{N} ().-]{5,50}$/u.test(v),
      'Enter a valid international phone number.',
    )
    .optional(),
  organisation: optional(160),
  city: optional(120),
  country: optional(120),
  message: text(4000).min(
    20,
    'Please share at least 20 characters about your request.',
  ),
  privacyAcknowledged: z.literal(true, {
    error: 'Please acknowledge the privacy notice.',
  }),
  sourcePath: z.enum(allowedPaths as [string, ...string[]]),
  website: z.literal('').default(''),
};
const options = categories.map((category) =>
  z
    .object({
      ...common,
      category: z.literal(category),
      details: z
        .object(
          Object.fromEntries(
            fields[category].map((f) => [f.key, fieldSchema(f)]),
          ),
        )
        .strict(),
    })
    .strict(),
);
export const enquirySchema = z
  .discriminatedUnion(
    'category',
    options as [(typeof options)[number], ...(typeof options)[number][]],
  )
  .superRefine((v, ctx) => {
    if (
      v.category === 'fleet' &&
      v.details.consumption !== undefined &&
      !v.details.consumptionUnit
    )
      ctx.addIssue({
        code: 'custom',
        path: ['details', 'consumptionUnit'],
        message: 'Choose a unit for consumption.',
      });
  });
export type Enquiry = z.infer<typeof enquirySchema>;
export function errorsFor(error: z.ZodError) {
  return Object.fromEntries(
    error.issues.map((issue) => [issue.path.join('.'), issue.message]),
  );
}
