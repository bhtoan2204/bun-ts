import type { IFactoryRepository } from "@/core/user/domain/repository";
import type { IUserRepository } from "@/core/user/domain/repository/iuser.repository";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { UserRepositoryImpl } from "./user.repository";

export class FactoryRepositoryImpl implements IFactoryRepository {
  private userRepository: IUserRepository;
  constructor(private readonly db: NodePgDatabase<any>) {
    this.userRepository = new UserRepositoryImpl(db);
  }
  UserRepository(): IUserRepository {
    return this.userRepository;
  }
}
