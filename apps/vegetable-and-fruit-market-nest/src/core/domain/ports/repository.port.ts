export interface BackendRepositoryPort<T, ID = number> {
  findAll(): Promise<T[]>;
  findById(id: ID): Promise<T | null>;
  save(entity: Partial<T>): Promise<T>;
  delete(id: ID): Promise<void>;
}
