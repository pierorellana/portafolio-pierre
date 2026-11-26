#!/usr/bin/env node
// Lee la salida JSON de Playwright (stdin) y muestra una línea por prueba con sus anotaciones.
let raw = '';
process.stdin
  .on('data', (chunk) => (raw += chunk))
  .on('end', () => {
    const report = JSON.parse(raw);
    const walk = (suite, trail = []) => {
      for (const spec of suite.specs || []) {
        for (const test of spec.tests) {
          const result = test.results[test.results.length - 1] || {};
          const notes = (result.annotations || test.annotations || [])
            .map((a) => a.description)
            .join(' | ');
          const status = result.status || test.status;
          if (status !== 'passed' && result.error)
            console.log(
              `   ↳ ${String(result.error.message).split('\n').slice(0, 3).join(' ⏎ ').slice(0, 400)}`
            );
          console.log(
            `${status.padEnd(8)} ${test.projectName.padEnd(9)} ${spec.title.padEnd(54)} ${notes.slice(0, 160)}`
          );
        }
      }
      (suite.suites || []).forEach((child) => walk(child, [...trail, suite.title]));
    };
    report.suites.forEach((suite) => walk(suite));
    const s = report.stats;
    console.log(
      `\nresumen: ${s.expected} ok · ${s.unexpected} fallos · ${s.flaky} intermitentes · ${s.skipped} omitidos`
    );
  });
