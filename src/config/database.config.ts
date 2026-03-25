import { z } from "zod";

const schema = z.object({
  CONNECTION_STRING: z.string().min(1),
});

type DatabaseEnv = z.infer<typeof schema>;

export class DatabaseConfig {
  private readonly connectionStringValue: string;

  constructor(env: Record<string, unknown>) {
    const parsed = schema.safeParse(env);

    if (!parsed.success) {
      console.error("Invalid Database env:", z.flattenError(parsed.error));
      process.exit(1);
    }

    this.connectionStringValue = parsed.data.CONNECTION_STRING;
  }

  get connectionString() {
    return this.connectionStringValue;
  }
}
