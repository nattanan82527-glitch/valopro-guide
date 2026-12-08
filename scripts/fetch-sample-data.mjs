// Downloads sample JSON from the public Valorant API into ./sample-data (for the project submission).
import { mkdir, writeFile } from 'node:fs/promises';

const endpoints = {
  'agents.json': 'https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=th-TH',
  'weapons.json': 'https://valorant-api.com/v1/weapons?language=th-TH',
  'maps.json': 'https://valorant-api.com/v1/maps?language=th-TH',
};

await mkdir('sample-data', { recursive: true });
for (const [file, url] of Object.entries(endpoints)) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} -> ${response.status}`);
  const json = await response.json();
  await writeFile(`sample-data/${file}`, JSON.stringify(json, null, 2));
  console.log(`saved sample-data/${file} (${json.data.length} items)`);
}
