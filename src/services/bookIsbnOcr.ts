import { createWorker, OEM } from 'tesseract.js';
import workerPath from 'tesseract.js/dist/worker.min.js?url';
import corePath from 'tesseract.js-core/tesseract-core-lstm.wasm.js?url';
import languagePath from '@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz?url';
import { extractIsbnsFromText } from './isbnExtractor';

export async function readPrintedIsbn(
  photo: File | HTMLCanvasElement,
  signal: AbortSignal
): Promise<string | undefined> {
  signal.throwIfAborted();
  const langPath = new URL('.', new URL(languagePath, document.baseURI)).href;
  const worker = await new Promise<Awaited<ReturnType<typeof createWorker>>>((resolve, reject) => {
    // Tesseract reports language and initialization failures through errorHandler.
    void createWorker('eng', OEM.LSTM_ONLY, {
      langPath,
      workerPath,
      corePath,
      workerBlobURL: false,
      errorHandler: reject
    }).then(resolve, reject);
  });

  try {
    signal.throwIfAborted();
    const result = await worker.recognize(photo);
    return extractIsbnsFromText(result.data.text).find(value => /^97[89]/.test(value));
  } finally {
    await worker.terminate();
  }
}
