// Splits verbatim product lines into key/value specification rows and plain feature lines. Nothing is rewritten.
const KV = /^([A-Za-z][A-Za-z0-9 ./&()'-]{1,34}?)\s*:-?\s*(\S.*)$/
const HEAD = /^(.{2,40}?)\s*:-?\s*$/

export function parseLine(line) {
  const kv = line.match(KV)
  if (kv && kv[1].trim().split(/\s+/).length <= 4 && !/^[a-e]\)/i.test(kv[1])) return { type: 'spec', key: kv[1].trim(), value: kv[2].trim() }
  const h = line.match(HEAD)
  if (h) return { type: 'head', text: h[1].trim() }
  if (/^[a-e]\)\s/i.test(line)) return { type: 'head', text: line.replace(/\s*:-?\s*$/, '') }
  return { type: 'text', text: line }
}

export function partition(items, ordered) {
  const parsed = items.map(parseLine)
  if (ordered) return { ordered: parsed }
  return {
    specs: parsed.filter((p) => p.type === 'spec'),
    features: parsed.filter((p) => p.type !== 'spec').map((p) => p.text),
  }
}
