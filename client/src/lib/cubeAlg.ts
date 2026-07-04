export async function invertAlg(alg: string): Promise<string> {
  const { Alg } = await import('cubing/alg');
  return Alg.fromString(alg).invert().toString();
}
