import { faker } from '@faker-js/faker';

export function randomCheckoutInfo() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode(),
  };
}