export type Part = {
  name: string;
  perKit: number;
  stock: number;
};

export function kitsInStock(parts: Part[]): number {
  return Math.min(...parts.map((p) => Math.floor(p.stock / p.perKit)));
}

export function limitingParts(parts: Part[]): string[] {
  const kits = kitsInStock(parts);
  return parts
    .filter((p) => Math.floor(p.stock / p.perKit) === kits)
    .map((p) => p.name);
}

export function sellOneKit(parts: Part[]): Part[] {
  if (parts.some((p) => p.stock < p.perKit)) return parts;
  return parts.map((p) => ({ ...p, stock: p.stock - p.perKit }));
}
