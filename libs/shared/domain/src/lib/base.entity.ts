export interface BaseEntity<ID = string | number> {
  id: ID;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}
