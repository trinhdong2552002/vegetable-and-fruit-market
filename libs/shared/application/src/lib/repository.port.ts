export interface RepositoryPort<T, ID = string | number> {
  findAll(): Promise<T[]>;
  findById(id: ID): Promise<T | null>;
  create(payload: Partial<T>): Promise<T>;
  update(id: ID, payload: Partial<T>): Promise<T>;
  delete(id: ID): Promise<void>;
}
