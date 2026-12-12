'use strict';

function add(parent, tag, text) {
  const node = document.createElement(tag);

  if (text) node.textContent = text;

  parent.append(node);

  return node;
}

function comparison(card, title, tracks, sampleId) {
  const wrap = add(card, 'div');
  wrap.className = 'comparison';

  const table = add(wrap, 'table');
  add(table, 'caption', title);

  const headings = add(add(table, 'thead'), 'tr');
  const cells = add(add(table, 'tbody'), 'tr');

  for (const [system, path] of Object.entries(tracks)) {
    add(headings, 'th', system).scope = 'col';

    const cell = add(cells, 'td');

    if (!path) {
      add(cell, 'span', 'Audio forthcoming');
      continue;
    }

    const audio = add(cell, 'audio');

    audio.controls = true;
    audio.preload = 'none';

    audio.setAttribute(
      'aria-label',
      sampleId + ': ' + system
    );

    audio.addEventListener('play', () => {
      document.querySelectorAll('audio').forEach(other => {
        if (other !== audio) other.pause();
      });
    });

    audio.addEventListener('error', () => {
      audio.hidden = true;
      add(cell, 'span', 'Audio unavailable');
    }, { once: true });

    audio.src = path;
  }
}

const root = document.getElementById('experiments');


// ============================================================
// 1. Comparison with Previously Reported ECSS Models
// 2. Performance Comparison under the CosyVoice 2.0 Framework
// ============================================================

for (const group of demoGroups) {
  const section = add(root, 'section');

  section.id = group.id;

  add(section, 'h2', group.title);

  group.samples.forEach((sample, index) => {
    const card = add(section, 'article');

    const sampleLabel = 'Sample ' + (index + 1);

    const sampleId = group.id + ' · ' + sampleLabel;

    add(card, 'h3', sampleLabel);

    for (const [label, text] of [
      ['Emotion', sample.emotion],
      ['Transcription', sample.target],
      ['Dialogue history', sample.context],
      ['Emotion description', sample.description]
    ]) {
      if (!text) continue;

      const field = add(card, 'p');
      field.className = 'field';

      add(field, 'strong', label + ': ');
      field.append(text);
    }

    comparison(
      card,
      'Reference Speech',
      { 'Ground Truth': sample.reference },
      sampleId
    );

    comparison(
      card,
      'Synthesized Speech',
      sample.tracks,
      sampleId
    );
  });
}


// ============================================================
// 3. Multi-Turn Dialogue Comparison
// ============================================================

const dialogueSection = add(root, 'section');

dialogueSection.id = 'dialogue-comparison';

add(
  dialogueSection,
  'h2',
  '3. Multi-Turn Dialogue Comparison'
);


// Experiment descriptions

const dialogueNotes = add(dialogueSection, 'ul');

for (const [label, text] of [
  [
    'Ground Truth',
    'All utterances from both speakers are natural recordings.'
  ],
  [
    'CosyVoice-Origin',
    'Speaker A’s original recordings are retained, while Speaker B’s utterances are synthesized by the original CosyVoice 2.0 model.'
  ],
  [
    'W³EDM',
    'Speaker A’s original recordings are retained, while Speaker B’s utterances are synthesized by the proposed W³EDM framework.'
  ]
]) {
  const item = add(dialogueNotes, 'li');

  add(item, 'strong', label + ': ');

  item.append(text);
}


// Dialogue samples

dialogueSamples.forEach((sample, index) => {
  const card = add(dialogueSection, 'article');

  const sampleLabel = 'Sample ' + (index + 1);

  add(card, 'h3', sampleLabel);


  // Dialogue transcription table

  const wrap = add(card, 'div');
  wrap.className = 'comparison';

  const table = add(wrap, 'table');
  table.className = 'dialogue-table';

  const header = add(add(table, 'thead'), 'tr');

  for (const label of [
    'Speaker',
    'Transcription',
    'Emotion'
  ]) {
    add(header, 'th', label).scope = 'col';
  }

  const body = add(table, 'tbody');

  for (const turn of sample.dialogue) {
    const row = add(body, 'tr');

    add(row, 'td', turn.speaker);
    add(row, 'td', turn.text);
    add(row, 'td', turn.emotion);
  }


  // Full dialogue audio comparison

  comparison(
    card,
    'Full Dialogue',
    sample.tracks,
    sample.id
  );
});
