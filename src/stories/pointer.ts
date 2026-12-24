import { ClientPoint, PixelPoint, PixelSize, pixelToPointer } from '@captainduckay/relief';

/** The viewport point over a bitmap position, measured from where its tiles are drawn. */
export function pointOnTiles(tiles: Element, size: PixelSize, pixel: PixelPoint): ClientPoint {
  return pixelToPointer(pixel, tiles.getBoundingClientRect(), size);
}

/** The element the browser itself finds under a viewport point. */
export function hitAt({ clientX, clientY }: ClientPoint): Element {
  const hit = document.elementFromPoint(clientX, clientY);
  if (!hit) throw new Error(`Nothing under (${clientX}, ${clientY})`);
  return hit;
}
