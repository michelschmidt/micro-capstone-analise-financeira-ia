export const SERASA_THRESHOLD_BRL = 50_000;
export function shouldQuerySerasa(value: number): boolean {
  return value > SERASA_THRESHOLD_BRL;
}
const REQUIRED = ["DRE","BALANCO_PATRIMONIAL","BALANCETE","DEMONSTRATIVO_FATURAMENTO","DOCUMENTO_CADASTRAL"];
export function findMissingDocuments(received: string[]): string[] {
  const set = new Set(received);
  return REQUIRED.filter((item) => !set.has(item));
}
