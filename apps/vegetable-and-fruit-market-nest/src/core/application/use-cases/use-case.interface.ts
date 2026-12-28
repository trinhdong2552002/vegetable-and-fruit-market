export interface BackendUseCase<TInput = void, TOutput = void> {
  execute(input: TInput): Promise<TOutput>;
}
