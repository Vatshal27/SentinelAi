'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createRuntimeReport } = require('../out/webview/runtime-report.js');

test('fixture provenance is retained and synthetic confirmations are not project confirmations', () => {
  const result = createRuntimeReport({
    mode: 'project-validation',
    provenance: { mode: 'project-validation', synthetic: true },
    target: { url: 'http://127.0.0.1:18000/' },
    attacks: [{ id: 'fixture-sqli', attackType: 'sqli', status: 'success', execution: 'executed', executed: true, provenance: { mode: 'project-validation', synthetic: true }, response: { statusCode: 200 } }],
    validations: [{ attackId: 'fixture-sqli', attackType: 'sqli', result: 'confirmed', projectConfirmed: false, provenance: { mode: 'project-validation', synthetic: true } }],
  });
  assert.equal(result.provenance.synthetic, true);
  assert.equal(result.summary.syntheticProbes, 1);
  assert.equal(result.summary.confirmed, 0);
  assert.equal(result.summary.runtimeTests, 1);
  assert.equal(result.coverage.find(row => row.check === 'attack type: sqli').executed, 1);
});

test('not-applicable probes are not also counted as skipped', () => {
  const result = createRuntimeReport({
    mode: 'project-validation', target: { url: 'http://127.0.0.1:3000/' },
    attacks: [{ id: 'na', attackType: 'idor', execution: 'not_applicable', executed: false, runtimeVerdict: 'not_applicable' }],
    validations: [{ attackId: 'na', attackType: 'idor', result: 'not_applicable' }],
  });
  assert.equal(result.summary.notApplicable, 1);
  assert.equal(result.summary.skippedProbes, 0);
  assert.equal(result.coverage.find(row => row.check === 'attack type: idor').notApplicable, 1);
});
