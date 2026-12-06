export class Product {
  constructor(readonly name: string) {}

  static namesOf(products: Product[]): string[] {
    return products.map((product) => product.name);
  }
}