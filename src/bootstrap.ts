import { Config } from "@/config/config";
import { createDbConnection } from "@/core/user/infrastructure/persistent/db/connection";
import { FactoryRepositoryImpl } from "@/core/user/infrastructure/persistent/repository";

export async function bootstrap() {
  const config = Config.load();
  const db = createDbConnection(config.database);
  const factoryRepository = new FactoryRepositoryImpl(db);
  console.log(config);
}
