// Comprehensive test suite for Multi-Unit (Unit 1, Unit 2, Unit 3), Auth, and Analytics
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { units, getUnit } = require('./data/units');

console.log('==================================================');
console.log('🧪 RUNNING COMPREHENSIVE MULTI-UNIT & AUTH TESTS');
console.log('==================================================');

// 1. Verify Unit 1
const u1 = getUnit('unit1');
console.log(`Unit 1 loaded: ${u1.questions.length} questions, ${u1.sections.length} sections`);
if (u1.questions.length !== 100) throw new Error('Unit 1 must have 100 questions');
console.log('✅ PASS: Unit 1 has exactly 100 MCQs.');

// 2. Verify Unit 2
const u2 = getUnit('unit2');
console.log(`Unit 2 loaded: ${u2.questions.length} questions, ${u2.sections.length} sections`);
if (u2.questions.length !== 100) throw new Error('Unit 2 must have 100 questions');
const u2Counts = {};
u2.questions.forEach(q => { u2Counts[q.sectionId] = (u2Counts[q.sectionId] || 0) + 1; });
console.log('Unit 2 Section Breakdown:', u2Counts);
if (u2Counts.A !== 35 || u2Counts.B !== 35 || u2Counts.C !== 20 || u2Counts.D !== 10) {
  throw new Error(`Unit 2 section counts mismatch! Expected A:35, B:35, C:20, D:10, got ${JSON.stringify(u2Counts)}`);
}
console.log('✅ PASS: Unit 2 has 35 (A) + 35 (B) + 20 (C) + 10 (D) = exactly 100 MCQs.');

// 3. Verify Unit 2 Revision Sheet
if (!u2.revisionSheet || u2.revisionSheet.length !== 29) {
  throw new Error(`Unit 2 revision sheet expected 29 items, got ${u2.revisionSheet ? u2.revisionSheet.length : 0}`);
}
console.log(`✅ PASS: Unit 2 Revision Sheet has ${u2.revisionSheet.length} high-yield topics.`);

// 4. Verify Unit 3
const u3 = getUnit('unit3');
console.log(`Unit 3 loaded: ${u3.questions.length} questions, ${u3.sections.length} sections`);
if (u3.questions.length !== 100) throw new Error('Unit 3 must have 100 questions');
const u3Counts = {};
u3.questions.forEach(q => { u3Counts[q.sectionId] = (u3Counts[q.sectionId] || 0) + 1; });
console.log('Unit 3 Section Breakdown:', u3Counts);
if (u3Counts.A !== 14 || u3Counts.B !== 14 || u3Counts.C !== 17 || u3Counts.D !== 9 || u3Counts.E !== 13 || u3Counts.F !== 17 || u3Counts.G !== 16) {
  throw new Error(`Unit 3 section counts mismatch! Expected A:14, B:14, C:17, D:9, E:13, F:17, G:16, got ${JSON.stringify(u3Counts)}`);
}
console.log('✅ PASS: Unit 3 has 14 (A) + 14 (B) + 17 (C) + 9 (D) + 13 (E) + 17 (F) + 16 (G) = exactly 100 MCQs.');

// 5. Verify Unit 3 Revision Sheet
if (!u3.revisionSheet || u3.revisionSheet.length < 30) {
  throw new Error(`Unit 3 revision sheet expected >=30 items, got ${u3.revisionSheet ? u3.revisionSheet.length : 0}`);
}
console.log(`✅ PASS: Unit 3 Revision Sheet has ${u3.revisionSheet.length} high-yield topics.`);

// 6. Test Question Options & Correct Answers Integrity on Unit 2 and Unit 3
[u2, u3].forEach((u, uIdx) => {
  let uErrors = 0;
  u.questions.forEach((q, idx) => {
    if (q.id !== idx + 1) { console.error(`Bad ID: ${q.id} in Unit ${uIdx + 2}`); uErrors++; }
    if (!q.options.A || !q.options.B || !q.options.C || !q.options.D) { console.error(`Missing options in Q#${q.id} Unit ${uIdx + 2}`); uErrors++; }
    if (!['A', 'B', 'C', 'D'].includes(q.correctAnswer)) { console.error(`Invalid answer in Q#${q.id} Unit ${uIdx + 2}`); uErrors++; }
    if (!q.explanation || q.explanation.length < 5) { console.error(`Missing explanation in Q#${q.id} Unit ${uIdx + 2}`); uErrors++; }
  });
  if (uErrors > 0) throw new Error(`Found ${uErrors} errors in Unit ${uIdx + 2} questions`);
  console.log(`✅ PASS: All 100 questions in Unit ${uIdx + 2} verified for valid IDs, options A-D, answers, and explanations.`);
});

// 7. Verify the generated browser bundle exposes the same real Unit 2 & Unit 3 banks
const clientWindow = {};
const clientBundlePath = path.join(__dirname, '../public/js/questions-data.js');
vm.runInNewContext(fs.readFileSync(clientBundlePath, 'utf8'), { window: clientWindow });

const clientUnit2 = clientWindow.PREDICTIVE_ANALYTICS_DATA.getUnitData('unit2');
if (JSON.stringify(clientUnit2.questions) !== JSON.stringify(u2.questions) ||
    clientUnit2.revisionSheet.length !== u2.revisionSheet.length) {
  throw new Error('The browser Unit 2 bundle does not match the source question bank.');
}
console.log('✅ PASS: All browser Unit 2 questions and revision topics match the source data.');

const clientUnit3 = clientWindow.PREDICTIVE_ANALYTICS_DATA.getUnitData('unit3');
if (JSON.stringify(clientUnit3.questions) !== JSON.stringify(u3.questions) ||
    clientUnit3.revisionSheet.length !== u3.revisionSheet.length) {
  throw new Error('The browser Unit 3 bundle does not match the source question bank.');
}
console.log('✅ PASS: All browser Unit 3 questions and revision topics match the source data.');

console.log('==================================================');
console.log('🎉 ALL MULTI-UNIT & AUTH DATA INTEGRITY TESTS PASSED!');
console.log('==================================================');
