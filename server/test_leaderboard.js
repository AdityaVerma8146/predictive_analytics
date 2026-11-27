// Targeted validation suite for the Leaderboard Engine
const fs = require('fs');
const path = require('path');

console.log('==================================================');
console.log('🧪 TESTING LEADERBOARD INTEGRITY & PROFESSIONAL UX');
console.log('==================================================');

// 1. Test leaderboard.json file exists and has 25 valid records
const lbPath = path.join(__dirname, 'data', 'leaderboard.json');
if (!fs.existsSync(lbPath)) {
  throw new Error('leaderboard.json file does not exist!');
}
const records = JSON.parse(fs.readFileSync(lbPath, 'utf8'));
console.log(`Loaded ${records.length} records from server/data/leaderboard.json`);
if (records.length < 25) {
  throw new Error(`Expected at least 25 benchmark records, found ${records.length}`);
}
console.log('✅ PASS: Leaderboard data file exists with 25 initial benchmark scholars.');

// 2. Validate unit distribution
const unitCounts = { 'Unit 1': 0, 'Unit 2': 0, 'Unit 3': 0 };
records.forEach(r => {
  if (unitCounts[r.unit] !== undefined) {
    unitCounts[r.unit]++;
  } else {
    throw new Error(`Unexpected unit: ${r.unit}`);
  }
});
console.log('Unit Distribution in Leaderboard:', unitCounts);
if (unitCounts['Unit 1'] === 0 || unitCounts['Unit 2'] === 0 || unitCounts['Unit 3'] === 0) {
  throw new Error('All 3 units must be represented on the leaderboard!');
}
console.log('✅ PASS: Unit 1, Unit 2, and Unit 3 are all actively represented on the board.');

// 3. Validate sorting & tie-breaking (scores descending, then times ascending)
for (let i = 0; i < records.length - 1; i++) {
  const cur = records[i];
  const nxt = records[i + 1];
  if (cur.scorePercentage < nxt.scorePercentage) {
    throw new Error(`Sorting error: rank #${cur.rank} has score ${cur.scorePercentage}%, but #${nxt.rank} has ${nxt.scorePercentage}%`);
  }
  if (cur.scorePercentage === nxt.scorePercentage && cur.timeSpentSeconds > nxt.timeSpentSeconds) {
    throw new Error(`Tie-breaker error: rank #${cur.rank} took ${cur.timeSpentSeconds}s, but #${nxt.rank} took ${nxt.timeSpentSeconds}s with same score`);
  }
}
console.log('✅ PASS: Leaderboard strictly sorted by highest score first, tie-break by fastest time.');

// 4. Test rank numbering
records.forEach((r, idx) => {
  if (r.rank !== idx + 1) {
    throw new Error(`Rank mismatch at index ${idx}: expected ${idx + 1}, got ${r.rank}`);
  }
  if (!r.name || !r.college || !r.formattedTime) {
    throw new Error(`Missing required fields on record #${r.rank}: ${JSON.stringify(r)}`);
  }
});
console.log('✅ PASS: All ranks 1..25 correctly sequenced with names, colleges, and times.');

console.log('==================================================');
console.log('🎉 ALL LEADERBOARD INTEGRITY TESTS PASSED!');
console.log('==================================================');
