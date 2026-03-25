import { config as loadEnv } from "dotenv";
import path from "path";
import process from "process";
import { z } from "zod";
import { DatabaseConfig } from "./database.config";

const baseSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  PORT: z.coerce.number().default(8080),
});

type BaseEnv = z.infer<typeof baseSchema>;

export class Config {
  private readonly base: BaseEnv;

  public readonly database: DatabaseConfig;

  private constructor(base: BaseEnv, database: DatabaseConfig) {
    this.base = base;
    this.database = database;
  }

  static load(): Config {
    const NODE_ENV = process.env.NODE_ENV ?? "development";

    const envFile = path.resolve(process.cwd(), "secret", `.env.${NODE_ENV}`);

    loadEnv({ path: envFile });

    const mergedEnv = {
      ...process.env,
      NODE_ENV,
    };

    const parsed = baseSchema.safeParse(mergedEnv);

    if (!parsed.success) {
      console.error("Invalid base env:", z.flattenError(parsed.error));
      process.exit(1);
    }

    const databaseConfig = new DatabaseConfig(mergedEnv);

    return new Config(parsed.data, databaseConfig);
  }

  get nodeEnv() {
    return this.base.NODE_ENV;
  }

  get port() {
    return this.base.PORT;
  }
}
