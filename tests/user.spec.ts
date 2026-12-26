import { test, expect } from '@playwright/test';

// os testes rodam em serie porque um depende do outro
test.describe.configure({ mode: 'serial' });

const username = 'joanapw148';

const user = {
  id: 148002,
  username: username,
  firstName: 'Joana',
  lastName: 'Silva',
  email: 'joana@teste.com',
  password: 'teste123',
  phone: '11999990000',
  userStatus: 1
};

test('POST user', async ({ request }) => {
  const response = await request.post('user', { data: user });
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.code).toBe(200);
  expect(body.message).toBe(String(user.id));
});

test('GET user', async ({ request }) => {
  const response = await request.get(`user/${username}`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(user.id);
  expect(body.username).toBe(username);
  expect(body.firstName).toBe(user.firstName);
  expect(body.email).toBe(user.email);
});

test('PUT user', async ({ request }) => {
  const userAlterado = { ...user, phone: '11988887777', userStatus: 2 };

  const response = await request.put(`user/${username}`, { data: userAlterado });
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.code).toBe(200);
  expect(body.message).toBe(String(user.id));
});

test('DELETE user', async ({ request }) => {
  const response = await request.delete(`user/${username}`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.code).toBe(200);
  expect(body.message).toBe(username);
});
