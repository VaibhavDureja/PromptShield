'use strict';
const $ = id => document.getElementById(id);
let mapping = Object.create(null);
$('redact').addEventListener('click', () => {
  const result = PromptShield.redact($('original').value);
  mapping = result.map;
  $('output').value = result.text;
  $('restored').value = '';
  const details = Object.entries(result.counts).map(([key, n]) => key + ': ' + n).join(', ');
  $('status').textContent = (details || 'No supported patterns found.') + ' Review manually before sharing.';
});
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('output').value);
    $('status').textContent = 'Copied. Check the text before submitting it.';
  } catch {
    $('output').select();
    $('status').textContent = 'Clipboard unavailable; copy the selected text manually.';
  }
});
$('restore').addEventListener('click', () => {
  $('restored').value = PromptShield.restore($('response').value, mapping);
});
$('clear').addEventListener('click', () => {
  mapping = Object.create(null);
  for (const id of ['original','output','response','restored']) $(id).value = '';
  $('status').textContent = 'Session cleared.';
});
