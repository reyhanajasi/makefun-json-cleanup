// Entrypoint: writes the entry program text to /output/entry.txt
// when /output exists, otherwise ./entry.txt for local tests.
// argv[2] may override the output path.
import fs from 'node:fs';

const entry = `// JSON cleanup: first record per id wins; survivors
// sort by ascending numeric id, all fields kept.
import fs from 'node:fs';

// Read stdin; empty input counts as an empty array.
const input = fs.readFileSync(0, 'utf8');
const records = input.trim() === '' ? [] : JSON.parse(input);

// One pass indexing by id: only the first record for an
// id is stored, so later duplicates are dropped whole.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric sort (negatives, large safe integers): compare
// rather than subtract, exact at the safe-integer edge.
const cleaned = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id)
);

// Exactly the resulting JSON array, nothing else.
process.stdout.write(JSON.stringify(cleaned));
`;

const outPath =
  process.argv[2] ||
  (fs.existsSync('/output') ? '/output/entry.txt' : './entry.txt');
fs.writeFileSync(outPath, entry);
