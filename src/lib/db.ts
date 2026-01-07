import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '@/db/schema';

const connectionString = process.env.DATABASE_URL!;

if (!connectionString) {
    throw new Error('DATABASE_URL is not defined');
}

// Cliente global para evitar múltiples conexiones en hot-reloading de desarrollo
const client = postgres(connectionString);
export const db = drizzle(client, { schema });
