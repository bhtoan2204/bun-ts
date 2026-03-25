import { users } from "@/core/user/infrastructure/persistent/db/schema";
import { UserEntity, type UserStatus } from "@user/domain/entity/user.entity";
import type { IUserRepository } from "@user/domain/repository/iuser.repository";
import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";

export class UserRepositoryImpl implements IUserRepository {
  constructor(private readonly db: NodePgDatabase<any>) {}

  async findById(id: string): Promise<UserEntity | null> {
    const [record] = await this.db.select().from(users).where(eq(users.id, id));

    if (!record) return null;

    return new UserEntity(
      record.id,
      record.email,
      record.passwordHash,
      record.phone,
      record.status as UserStatus,
      record.isVerified,
    );
  }

  async save(user: UserEntity): Promise<void> {
    await this.db
      .insert(users)
      .values({
        id: user.id,
        email: user.email,
        passwordHash: user.passwordHash,
        phone: user.phone,
        status: user.status,
        isVerified: user.isVerified,
      })
      .onConflictDoUpdate({
        target: users.id,
        set: {
          email: user.email,
          passwordHash: user.passwordHash,
          phone: user.phone,
          status: user.status,
          isVerified: user.isVerified,
          updatedAt: new Date(),
        },
      });
  }
}
