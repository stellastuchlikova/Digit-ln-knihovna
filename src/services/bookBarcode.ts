import { prepareZXingModule, readBarcodes } from 'zxing-wasm/reader';
import wasmUrl from 'zxing-wasm/reader/zxing_reader.wasm?url';
import { extractIsbnsFromText } from './isbnExtractor';

prepareZXingModule({ overrides: { locateFile: () => wasmUrl } });

export async function readBookBarcode(photo: File | HTMLCanvasElement): Promise<{
  isbn?: string;
  otherCode?: string;
}> {
  const image = photo instanceof File
    ? photo
    : photo.getContext('2d')!.getImageData(0, 0, photo.width, photo.height);
  const codes = await readBarcodes(image, {
    tryHarder: true,
    tryInvert: true,
    tryRotate: true,
    tryDownscale: true
  });

  for (const { text } of codes) {
    const isbn = extractIsbnsFromText(text).find(value => /^97[89]/.test(value));
    if (isbn) return { isbn };
  }

  const otherCode = codes[0]?.text.trim().slice(0, 40);
  return { otherCode };
}
