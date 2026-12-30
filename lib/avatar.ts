const UPLOAD_PREFIX = "data:image/jpeg;base64,";
const MAX_UPLOAD_BYTES = 300 * 1024;

type Pictures = { avatarUrl: string | null; googleAvatarUrl: string | null };

/** A picture the person chose, else their Google one. Null shows the letter of their email. */
export const pickAvatar = (user: Pictures) => user.avatarUrl ?? user.googleAvatarUrl;

export const isAvatarUpload = (value: string) => value.startsWith("data:");

/** The path of someone's uploaded picture. The version changes it whenever they upload again. */
export const avatarPath = (userId: string, version = "") => `/api/avatar/${userId}?v=${version}`;

/** Reads the JPEG that the picture picker makes. Null if it's anything else. */
export function readAvatarUpload(value: string) {
  if (!value.startsWith(UPLOAD_PREFIX)) return null;
  const data = Buffer.from(value.slice(UPLOAD_PREFIX.length), "base64");
  const isJpeg = data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff;
  return isJpeg && data.length <= MAX_UPLOAD_BYTES ? new Uint8Array(data) : null;
}
