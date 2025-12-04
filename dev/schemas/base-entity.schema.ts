import z from 'zod';

export const baseEntitySchema = z.object({
  id: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export type BaseEntity = z.infer<typeof baseEntitySchema>;
