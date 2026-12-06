import { DataTable } from '@cucumber/cucumber';

export class Customer {
  constructor(
    readonly firstName: string,
    readonly lastName: string,
    readonly postalCode: string,
  ) {}

  static fromTable(table: DataTable): Customer {
    const data = table.rowsHash();
    return new Customer(data.firstName, data.lastName, data.postalCode);
  }
}