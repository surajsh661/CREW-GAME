// Unpacks a picture away from the game's own thread. Uses basis_transcoder (Apache-2.0, LICENSE.txt).
importScripts("basis_transcoder.js");
const ready = BASIS().then((m) => (m.initializeBasis(), m));
onmessage = async ({ data: { id, url, kind } }) => {
  let k;
  try {
    const M = await ready, r = await fetch(url);
    if (!r.ok) throw Error(url + " " + r.status);
    k = new M.KTX2File(new Uint8Array(await r.arrayBuffer()));
    if (!k.isValid() || !k.startTranscoding()) throw Error(url + " is not a packed picture");
    const f = M.transcoder_texture_format[kind], fmt = f.value ?? f, mips = [];
    for (let i = 0; i < k.getLevels(); i++) {
      const at = k.getImageLevelInfo(i, 0, 0), data = new Uint8Array(k.getImageTranscodedSizeInBytes(i, 0, 0, fmt));
      if (!k.transcodeImage(data, i, 0, 0, fmt, 0, -1, -1)) throw Error(url + " level " + i);
      mips.push({ data, width: at.origWidth, height: at.origHeight });
    }
    postMessage({ id, mips }, mips.map((m) => m.data.buffer));
  } catch (e) { postMessage({ id, error: String(e) }); }
  if (k) { k.close(); k.delete(); }
};
