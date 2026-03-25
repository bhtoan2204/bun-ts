export class ProfileEntity {
  constructor(
    private readonly _userId: string,
    private _displayName: string,
    private _birthDate: Date,
    private _gender: string,
    private _interestedIn: string,
    private _location: { lat: number; lon: number },
    private _maxDistanceKm: number = 50,
    private _minAgePref: number = 18,
    private _maxAgePref: number = 50,
  ) {}

  get userId(): string {
    return this._userId;
  }
  get location() {
    return this._location;
  }
  get maxDistanceKm(): number {
    return this._maxDistanceKm;
  }
  get minAgePref(): number {
    return this._minAgePref;
  }
  get maxAgePref(): number {
    return this._maxAgePref;
  }
  get displayName(): string {
    return this._displayName;
  }
  get birthDate(): Date {
    return this._birthDate;
  }
  get gender(): string {
    return this._gender;
  }
  get interestedIn(): string {
    return this._interestedIn;
  }
}
