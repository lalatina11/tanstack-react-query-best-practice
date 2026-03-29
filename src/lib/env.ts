import z from "zod";
import "dotenv/config";

const envSchema = z.object({
  DATABASE_URL: z.url(),
});

const validation = envSchema.safeParse(process.env);

if (!validation.success) {
  throw new Error(`.env Error!\n${validation.error.message}`);
}

const ENV = validation.data;

export default ENV;
