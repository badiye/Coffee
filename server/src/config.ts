import 'dotenv/config';
import { z } from 'zod';


const EnvSchema = z.object({
NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
PORT: z.string().default('4000'),
MONGODB_URI: z.string().url(),
FRONTEND_ORIGIN: z.string().optional(),
});


const _env = EnvSchema.safeParse(process.env);


if (!_env.success) {
console.error('❌ Invalid environment variables:', _env.error.flatten().fieldErrors);
process.exit(1);
}


export const env = _env.data;