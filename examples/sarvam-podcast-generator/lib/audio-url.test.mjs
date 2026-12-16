import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isUploadThingUrl } from './audio-url.ts';

test('accepts HTTPS UploadThing hosts and their subdomains', () => {
  for (const value of ['https://utfs.io/f/audio', 'https://uploadthing.com/f/audio',
    'https://files.uploadthing.com/f/audio', 'https://UTFS.IO/f/audio']) {
    assert.equal(isUploadThingUrl(value), true);
  }
});

test('keeps other protocols, hosts and non-URL audio sources on the normal path', () => {
  for (const value of ['http://utfs.io/f/audio', 'https://example.org/audio',
    'data:audio/wav;base64,AA==', '/audio.wav', 'not a URL']) {
    assert.equal(isUploadThingUrl(value), false);
  }
});
