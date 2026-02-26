-- Optional seed data for ClinicalGap MVP
-- Run AFTER schema.sql

insert into public.problems (
  title, specialty, impact, description, context, current_gap,
  solution_type, skills_needed, impact_score, validated_by, collaborators,
  status, champion_name, champion_role, champion_institution
) values
(
  'Medical Visit Pricing is Opaque and Unpredictable',
  'Primary Care',
  array['Patient Experience','Cost Reduction'],
  'Patients can’t get a clear cost estimate before a medical visit. Pricing varies between facilities, insurance coverage is hard to verify in advance, and surprise bills remain common even for routine care.',
  'The No Surprises Act addressed some emergency billing, but routine care pricing is still a black box. Price transparency tools exist but are buried, incomplete, and not patient-friendly.',
  'Chargemasters are technically public but unreadable. Insurance portals show estimates that rarely match reality. Need a patient-facing estimate that’s understandable and actionable before the visit.',
  array['Software / App'],
  array['Software Engineering','Health Policy','UX Design'],
  10, 8, 14,
  'approved',
  'Connor Alder',
  'Medical student',
  'MD+ community'
),
(
  'Spaced Repetition Overload — No Feedback on What You’re Actually Learning',
  'Medical Education',
  array['Education Quality','Clinician Burnout'],
  'Students spend 1–3 hours/day reviewing Anki flashcards with little synthesis, reflection, or high-level feedback. It’s easy to grind reviews without knowing what’s sticking or why you’re missing cards.',
  'Anki is the de facto med school study tool, but retention data is trapped inside the app. There’s no daily digest of what you learned, no pattern detection across weak topics, and no prompt for higher-order application.',
  'Need a tool that summarizes daily learning, identifies weak-spot patterns, and delivers one daily follow-up question that tests clinical reasoning (not just recall).',
  array['Software / App'],
  array['Software Engineering','AI / NLP','Medical Education Research'],
  9, 11, 18,
  'approved',
  'Connor Alder',
  'Medical student',
  'MD+ community'
),
(
  'Medication Reconciliation Errors During ED Handoffs',
  'Emergency Medicine',
  array['Patient Safety'],
  'During shift changes in the ED, medication lists are frequently incomplete or contain discrepancies, leading to duplicate dosing or omissions.',
  'Observed across multiple centers. Current EHRs flag allergies but not real-time dosing conflicts during transitions.',
  'Existing reconciliation tools are built for admission workflows, not shift-change workflows. Need handoff-first design.',
  array['Software / App'],
  array['Software Engineering','UX Design','Clinical Validation'],
  9, 3, 7,
  'approved',
  'Dr. Sarah K.',
  'EM resident (PGY-2)',
  'Academic medical center'
);

