import { MongoClient } from 'mongodb';
import { readFile } from 'node:fs/promises';

const file = new URL('./Saatklar_Pflanzen_100.json', import.meta.url);
const plants = JSON.parse(await readFile(file, 'utf8'));
const monthFields = ['sowingIndoorMonths', 'directSowMonths', 'plantingMonths', 'harvestMonths'];

if (!Array.isArray(plants) || plants.length === 0 ||
  plants.some((plant) => typeof plant?.name !== 'string' || !plant.name.trim() ||
    typeof plant.slug !== 'string' || !plant.slug.trim() ||
    monthFields.some((field) => !Array.isArray(plant[field]) ||
      plant[field].some((month) => !Number.isInteger(month) || month < 1 || month > 12))) ||
  new Set(plants.map((plant) => plant.name)).size !== plants.length ||
  new Set(plants.map((plant) => plant.slug)).size !== plants.length) {
  console.error('Die Importdatei enthält ungültige oder doppelte Datensätze.');
  process.exit(1);
}

if (process.argv.includes('--dry-run')) {
  console.log(`Importdatei geprüft: ${plants.length} Pflanzen. Keine Datenbankverbindung aufgebaut.`);
  process.exit(0);
}

const uri = process.env.DB_URI;
if (!uri) {
  console.error('DB_URI fehlt. Starte: node --env-file=.env data/plants/import-plants.mjs');
  process.exit(1);
}
const client = new MongoClient(uri);
try {
  await client.connect();
  const collection = client.db('SaatklarDB').collection('plants');
  const result = await collection.bulkWrite(plants.map((plant) => ({
    updateOne: { filter: { name: plant.name, createdBy: { $exists: false } }, update: { $set: plant }, upsert: true }
  })), { ordered: false });
  console.log(`Fertig: ${plants.length} Pflanzen verarbeitet; ${result.upsertedCount} neu angelegt, ${result.modifiedCount} aktualisiert.`);
} catch {
  console.error('Import fehlgeschlagen. Prüfe die Atlas-Verbindung und die Schreibrechte. Bei einem Teilimport kann das Skript erneut gestartet werden.');
  process.exitCode = 1;
} finally {
  await client.close();
}
