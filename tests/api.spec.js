import { test, expect } from '@playwright/test';

test('API Flow (Working)', async ({ request }) => {

  // GET USERS
  const res = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(body.length).toBeGreaterThan(0);

  // Validate one field
  expect(body[0]).toHaveProperty('name');
});