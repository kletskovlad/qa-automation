import fs from 'node:fs';

const reportPath = process.argv[2] || 'test-results-lab9/results.json';
const outputMdPath = process.argv[3] || 'pr-summary.md';

if (!fs.existsSync(reportPath)) {
  const fallback = [
    '## Підсумок прогону автотестів (ЛР №9 · Варіант 5)',
    '',
    'Файл JSON-звіту не знайдено.',
  ].join('\n');
  fs.writeFileSync(outputMdPath, fallback, 'utf-8');
  process.exit(0);
}

const raw = JSON.parse(fs.readFileSync(reportPath, 'utf-8'));

let passed = 0;
let failed = 0;
let flaky = 0;
let skipped = 0;
const failedNames = [];

function walkSuites(suites) {
  for (const suite of suites || []) {
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        const status = test.status; // 'expected' | 'unexpected' | 'flaky' | 'skipped'
        if (status === 'expected') {
          passed += 1;
        } else if (status === 'flaky') {
          flaky += 1;
        } else if (status === 'skipped') {
          skipped += 1;
        } else if (status === 'unexpected') {
          failed += 1;
          failedNames.push(`${suite.title ? suite.title + ' › ' : ''}${spec.title}`);
        }
      }
    }
    walkSuites(suite.suites);
  }
}

walkSuites(raw.suites);

const total = passed + failed + flaky + skipped;
const statusBadge = failed > 0 ? '❌ Є падіння' : flaky > 0 ? '⚠️ Є нестабільні тести' : '✅ Усі тести пройшли';

const lines = [
  '## Підсумок прогону автотестів (ЛР №9 · Варіант 5)',
  '',
  `**Статус:** ${statusBadge}`,
  '',
  '| Метрика | Кількість |',
  '| :--- | :---: |',
  `| ✅ Пройдено (Passed) | **${passed}** |`,
  `| ❌ Упало (Failed) | **${failed}** |`,
  `| ⚠️ Нестабільних (Flaky) | **${flaky}** |`,
  `| ⏭️ Пропущено (Skipped) | **${skipped}** |`,
  `| 📊 Усього виконано | **${total}** |`,
];

if (failedNames.length > 0) {
  lines.push('', '### Упалі тести:');
  for (const name of failedNames) {
    lines.push(`- \`${name}\``);
  }
}

lines.push('', '_Згенеровано автоматично в конвеєрі GitHub Actions (шардування 4x + об’єднання звітів)._');

fs.writeFileSync(outputMdPath, lines.join('\n'), 'utf-8');
