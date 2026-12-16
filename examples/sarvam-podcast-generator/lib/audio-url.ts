/** Identify UploadThing file hosts before interpreting their response as audio data. */
export function isUploadThingUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password &&
      ['uploadthing.com', 'utfs.io'].some(host =>
        url.hostname === host || url.hostname.endsWith(`.${host}`));
  } catch {
    return false;
  }
}
