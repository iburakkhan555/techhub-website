// Run `node view-enquiries.js` in the project folder to review saved demo enquiries.
// This file is intended for the local developer's terminal and is not a public admin page.
const fs = require('node:fs/promises');
const path = require('node:path');

(async () => {
  const file = path.join(__dirname, 'data', 'enquiries.json');
  let records;
  try {
    records = JSON.parse(await fs.readFile(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') records = [];
    else throw error;
  }

  if (!Array.isArray(records) || records.length === 0) {
    console.log('No enquiries have been saved yet. Submit the Contact or Request a Quote form first.');
    return;
  }

  console.log(`\nTechHub saved enquiries: ${records.length}\n`);
  for (const item of records) {
    console.log('----------------------------------------');
    console.log(`Reference: ${item.id}`);
    console.log(`Date:      ${item.submittedAt}`);
    console.log(`Form:      ${item.formType}`);
    console.log(`Name:      ${item.name}`);
    console.log(`Email:     ${item.email}`);
    console.log(`Subject:   ${item.subject}`);
    if (item.budget) console.log(`Budget:    ${item.budget}`);
    console.log(`Message:   ${item.message}`);
  }
  console.log('----------------------------------------\n');
})().catch(error => {
  console.error('Could not read enquiries:', error.message);
  process.exit(1);
});
