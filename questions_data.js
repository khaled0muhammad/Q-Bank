// questions_data.js
// Bundled baseline: intentionally EMPTY in the multi-subject build.
// Subjects are seeded in index.html (SEED_SUBJECTS) and can be added/renamed
// by an admin (Firestore `subjects` collection). Lectures, questions and
// summaries live in Firestore and carry a subjectId; legacy docs without a
// subjectId (the old single-subject bank) are never shown in any subject.
// SEED_MS is unchanged from the previous build so incremental Firestore
// sync still downloads every change newer than the original baseline.

const SEED_MS = Date.UTC(2026, 9, 5);   // baseline time; the site only downloads Firestore changes newer than this
const LECTURES = [];
const ALL_QUESTIONS = [];
