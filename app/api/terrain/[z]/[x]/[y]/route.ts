const SOURCE = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium";

// Roughly 76–92°E and 24–33°N: Nepal and what surrounds it at low zoom.
const WEST = 76;
const EAST = 92;
const NORTH = 33;
const SOUTH = 24;

const column = (lng: number, z: number) => Math.floor(((lng + 180) / 360) * 2 ** z);
const row = (lat: number, z: number) =>
  Math.floor(((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * 2 ** z);

/** Open elevation tiles, passed through so they can be cached close to visitors. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ z: string; x: string; y: string }> },
) {
  const path = await params;
  const [z, x, y] = [path.z, path.x, path.y].map(Number);

  const isNepal =
    [z, x, y].every(Number.isInteger) &&
    z >= 4 &&
    z <= 13 &&
    x >= column(WEST, z) &&
    x <= column(EAST, z) &&
    y >= row(NORTH, z) &&
    y <= row(SOUTH, z);
  if (!isNepal) return new Response(null, { status: 404 });

  const load = () =>
    fetch(`${SOURCE}/${z}/${x}/${y}.png`, { signal: AbortSignal.timeout(10_000) }).catch(() => null);
  const tile = (await load()) ?? (await load());
  if (!tile?.ok) return new Response(null, { status: 502 });

  return new Response(tile.body, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
