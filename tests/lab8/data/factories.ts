import { faker } from '@faker-js/faker';

export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  locked: { username: 'locked_out_user', password: 'secret_sauce' },
  slow: { username: 'performance_glitch_user', password: 'secret_sauce' },
} as const;

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function makeCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}

export interface BoundaryCustomerCase {
  label: string;
  customer: Customer;
}

export function makeBoundaryCustomerCases(): BoundaryCustomerCase[] {
  return [
    {
      label: 'прізвище з апострофом',
      customer: makeCustomer({ lastName: "O'Connor-Koval'chuk" }),
    },
    {
      label: 'дуже довге ім’я (120 символів)',
      customer: makeCustomer({ firstName: faker.string.alpha({ length: 120 }) }),
    },
    {
      label: 'поштовий індекс із літерами (формат UK/CA)',
      customer: makeCustomer({ postalCode: 'SW1A 1AA' }),
    },
  ];
}
