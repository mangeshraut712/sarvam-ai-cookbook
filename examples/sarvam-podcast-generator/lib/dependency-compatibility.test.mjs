import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createUploadthing, createRouteHandler } from 'uploadthing/next';
import { Inngest } from 'inngest';
import { serve } from 'inngest/next';

test('patched Effect platform preserves UploadThing route metadata', async () => {
  const f = createUploadthing();
  const handler = createRouteHandler({ router: {
    audio: f({ audio: { maxFileSize: '16MB' } }).onUploadComplete(async () => ({ ok: true })),
  } });
  const response = await handler.GET(new Request('http://localhost/api/uploadthing'));
  assert.equal(response.status, 200);
  assert.equal((await response.json())[0].slug, 'audio');
});

test('patched Zod v3 export preserves local Inngest introspection', async () => {
  const client = new Inngest({ id: 'compatibility-fixture', isDev: true });
  const handler = serve({ client, functions: [] });
  const response = await handler.GET(new Request('http://localhost/api/inngest'), {});
  assert.equal(response.status, 200);
});
