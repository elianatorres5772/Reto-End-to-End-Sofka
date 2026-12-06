import { DataTable } from '@cucumber/cucumber';

export class Product {
  constructor(readonly name: string) {}

  static fromTable(table: DataTable): Product[] {
    return table.hashes().map((row) => new Product(row.product));
  }

  static namesOf(products: Product[]): string[] {
    return products.map((product) => product.name);
  }
}