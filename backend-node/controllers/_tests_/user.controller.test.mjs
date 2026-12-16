import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire, Module, stripTypeScriptTypes } from 'node:module';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const controllerUrl = new URL('../user.controller.ts', import.meta.url);
const controllerPath = fileURLToPath(controllerUrl);
const controllerDirectory = dirname(controllerPath);
const controllerRequire = createRequire(controllerUrl);
const controllerSource = readFileSync(controllerUrl, 'utf8').replace(
  "import { z } from 'zod';",
  "const { z } = require('zod');",
);
const outputText = stripTypeScriptTypes(controllerSource, { mode: 'strip' });
const controllerModule = new Module(controllerPath);
controllerModule.filename = controllerPath;
controllerModule.paths = Module._nodeModulePaths(controllerDirectory);
controllerModule.require = controllerRequire;
controllerModule._compile(outputText, controllerPath);

const { createUserController } = controllerModule.exports;

function createResponse() {
  return {
    statusCode: undefined,
    body: undefined,
    status(statusCode) {
      this.statusCode = statusCode;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('creates a user and defaults the role to user', async () => {
  const response = createResponse();
  const errors = [];

  await createUserController(
    { body: { email: 'person@example.com', username: 'person' } },
    response,
    (error) => errors.push(error),
  );

  assert.deepEqual(errors, []);
  assert.equal(response.statusCode, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.email, 'person@example.com');
  assert.equal(response.body.data.username, 'person');
  assert.equal(response.body.data.role, 'user');
  assert.equal(typeof response.body.data.createdAt, 'string');
});

test('forwards an invalid email to the error middleware', async () => {
  const response = createResponse();
  const errors = [];

  await createUserController(
    { body: { email: 'not-an-email', username: 'person' } },
    response,
    (error) => errors.push(error),
  );

  assert.equal(response.statusCode, undefined);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].name, 'ZodError');
});

test('forwards a too-short username to the error middleware', async () => {
  const response = createResponse();
  const errors = [];

  await createUserController(
    { body: { email: 'person@example.com', username: 'ab' } },
    response,
    (error) => errors.push(error),
  );

  assert.equal(response.statusCode, undefined);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].name, 'ZodError');
});

test('forwards a missing request body to the error middleware', async () => {
  const response = createResponse();
  const errors = [];

  await createUserController({ body: undefined }, response, (error) => errors.push(error));

  assert.equal(response.statusCode, undefined);
  assert.equal(errors.length, 1);
  assert.equal(errors[0].name, 'ZodError');
});
