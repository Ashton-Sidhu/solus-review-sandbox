export interface Job { id: string; run(): void }
export const registry: Job[] = []
export function register(job: Job): void {
  registry.push(job)
}
