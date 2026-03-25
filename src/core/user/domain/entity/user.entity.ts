export type UserStatus = "active" | "banned" | "suspended";

export class UserEntity {
  constructor(
    private readonly _id: string,
    private _email: string,
    private _passwordHash: string,
    private _phone: string | null = null,
    private _status: UserStatus = "active",
    private _isVerified: boolean = false,
  ) {}

  // Getters
  get id(): string {
    return this._id;
  }
  get email(): string {
    return this._email;
  }
  get passwordHash(): string {
    return this._passwordHash;
  }
  get phone(): string | null {
    return this._phone;
  }
  get status(): UserStatus {
    return this._status;
  }
  get isVerified(): boolean {
    return this._isVerified;
  }

  // Domain Behaviors
  public banUser(): void {
    this._status = "banned";
  }

  public updatePassword(newHash: string): void {
    this._passwordHash = newHash;
  }

  public verifyAccount(): void {
    this._isVerified = true;
  }
}
