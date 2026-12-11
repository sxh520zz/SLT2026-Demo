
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

for (const group of demoGroups) {
  const section = add(root, 'section');

  section.id = group.id;
  add(section, 'h2', group.title);

  group.samples.forEach((sample, index) => {
    const card = add(section, 'article');

    const sampleLabel =
      'Sample ' + (index + 1) +
      (sample.id ? ' · ID: ' + sample.id : '');

    const sampleId = group.id + ' · ' + sampleLabel;

    add(
      card,
      'h3',
      sampleLabel +
      (sample.target ? ' · Transcription: ' + sample.target : '')
    );

    for (const [label, text] of [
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
      'Reference',
      { 'Ground Truth': sample.reference },
      sampleId
    );

    comparison(
      card,
      'Synthesis',
      sample.tracks,
      sampleId
    );
  });
}
