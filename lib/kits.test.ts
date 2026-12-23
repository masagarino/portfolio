import { describe, expect, it } from "vitest";

import { kitsInStock, limitingParts, sellOneKit, type Part } from "./kits";

const parts: Part[] = [
  { name: "Hub", perKit: 1, stock: 14 },
  { name: "Sensor", perKit: 2, stock: 18 },
  { name: "Camera", perKit: 1, stock: 11 },
];

describe("kitsInStock", () => {
  it("is the lowest of floor(stock / needed) across the parts", () => {
    expect(kitsInStock(parts)).toBe(9); // sensors: floor(18 / 2)
  });

  it("is zero when any part is out of stock", () => {
    const out = [parts[0], { ...parts[1], stock: 0 }, parts[2]];
    expect(kitsInStock(out)).toBe(0);
  });

  it("floors a partial kit", () => {
    const odd = [parts[0], { ...parts[1], stock: 3 }, parts[2]];
    expect(kitsInStock(odd)).toBe(1);
  });
});

describe("limitingParts", () => {
  it("names the part that limits the count", () => {
    expect(limitingParts(parts)).toEqual(["Sensor"]);
  });

  it("names every part tied for the limit", () => {
    const tied: Part[] = [
      { name: "Hub", perKit: 1, stock: 9 },
      { name: "Sensor", perKit: 2, stock: 18 },
      { name: "Camera", perKit: 1, stock: 11 },
    ];
    expect(limitingParts(tied)).toEqual(["Hub", "Sensor"]);
  });
});

describe("sellOneKit", () => {
  it("subtracts one kit's parts", () => {
    expect(sellOneKit(parts).map((p) => p.stock)).toEqual([13, 16, 10]);
  });

  it("changes nothing when no full kit is in stock", () => {
    const short = [parts[0], { ...parts[1], stock: 1 }, parts[2]];
    expect(sellOneKit(short).map((p) => p.stock)).toEqual([14, 1, 11]);
  });

  it("does not mutate its input", () => {
    sellOneKit(parts);
    expect(parts[0].stock).toBe(14);
  });
});
