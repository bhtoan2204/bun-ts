import type { IUserRepository } from "@/core/user/domain/repository/iuser.repository";

export interface IFactoryRepository {
  UserRepository(): IUserRepository;
}
