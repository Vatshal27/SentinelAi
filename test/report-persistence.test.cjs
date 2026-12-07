const { test } = require('node:test');
const assert = require('node:assert/strict');
const { persistUnifiedReport } = require('../out/report-persistence.js');
const { renderProjectReportMarkdown } = require('../out/project-report.js');
function adapter(seed = {}) {
  const files = new Map(Object.entries(seed).map(([key, value]) => [key, Buffer.from(value)]));
  return { files, api: {
    read: async path => { if (!files.has(path)) throw Object.assign(new Error('missing'), { code: 'FileNotFound' }); return files.get(path); },
    write: async (path, data) => { files.set(path, Buffer.from(data)); }, delete: async path => { files.delete(path); },
  } };
}
test('every workflow updates one shared four-section report; LLM skipped is explicit', async () => {
  const fs = adapter();
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'staticAnalysis', { findings: [{ type: 'SQLi' }] }, '2026-01-01T00:00:00Z');
  let json = JSON.parse(fs.files.get('report.json').toString());
  assert.deepEqual(Object.keys(json.sections).sort(), ['llmAnalysis', 'projectValidation', 'safeSimulation', 'staticAnalysis']);
  assert.equal(json.sections.staticAnalysis.status, 'completed');
  assert.equal(json.sections.llmAnalysis.status, 'skipped');
  assert.match(fs.files.get('report.md').toString(), /## LLM analysis[\s\S]*disabled/i);
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'safeSimulation', { mode: 'simulation', projectVulnerabilityConfirmed: false }, '2026-01-01T00:01:00Z');
  json = JSON.parse(fs.files.get('report.json').toString());
  assert.equal(json.sections.staticAnalysis.result.findings[0].type, 'SQLi');
  assert.equal(json.sections.safeSimulation.status, 'completed');
  assert.match(fs.files.get('report.md').toString(), /not test or establish vulnerabilities in this workspace/i);
});

test('runtime reports are compacted below 128 KiB and workflow reruns replace rather than append', async () => {
  const fs = adapter();
  const attacks = Array.from({ length: 400 }, (_, index) => ({
    id: `attack-${index}`, attackType: 'fixture', status: 'success', target: 'http://127.0.0.1/test',
    response: { statusCode: 200, body: 'B'.repeat(12000) },
    evidence: [{ type: 'response', content: 'E'.repeat(12000) }],
    sensitiveData: [{ dataType: 'Email', fieldPath: '$.email', maskedValue: 'v***@example.test' }],
  }));
  const result = { mode: 'simulation', summary: { plannedProbes: 400, runtimeTests: 400, syntheticConfirmed: 12 }, coverage: [{ check: 'planned probes', count: 400 }], findings: [{ id: 'synthetic-finding', type: 'XSS fixture' }], attacks, validations: [], runtime: { attacks, validations: [] }, containers: [{ id: 'duplicate-container-data' }], reportFiles: [{ path: '/tmp/large-output' }] };
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'safeSimulation', result, '2026-10-31T01:00:00Z');
  const firstJson = fs.files.get('report.json').toString();
  const firstMarkdown = fs.files.get('report.md').toString();
  assert.ok(Buffer.byteLength(firstJson) <= 128 * 1024);
  assert.ok(Buffer.byteLength(firstMarkdown) <= 128 * 1024);
  const first = JSON.parse(firstJson);
  const compact = first.sections.safeSimulation.result;
  assert.equal(compact.summary.plannedProbes, 400);
  assert.equal(compact.findings[0].id, 'synthetic-finding');
  assert.equal(compact.runtime, undefined, 'duplicate nested runtime payload is omitted');
  assert.equal(compact.containers, undefined);
  assert.equal(compact.reportFiles, undefined);
  assert.ok(compact.reportCompaction.itemsOmitted > 0 || compact.reportCompaction.charactersTrimmed > 0);
  assert.doesNotMatch(firstJson, /B{1000}|E{1000}/);

  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'safeSimulation', { mode: 'simulation', summary: { plannedProbes: 1 }, findings: [{ id: 'fresh-only', type: 'new fixture' }], attacks: [], validations: [] }, '2026-10-31T01:01:00Z');
  const secondJson = fs.files.get('report.json').toString();
  const second = JSON.parse(secondJson);
  assert.ok(Buffer.byteLength(secondJson) < Buffer.byteLength(firstJson));
  assert.equal(second.sections.safeSimulation.result.findings[0].id, 'fresh-only');
  assert.doesNotMatch(secondJson, /attack-399|synthetic-finding/);
  assert.match(fs.files.get('report.md').toString(), /fresh-only|new fixture/);
  assert.doesNotMatch(fs.files.get('report.md').toString(), /attack-399|XSS fixture/);
});
test('failed Markdown write restores both files; foreign reports are not overwritten', async () => {
  const fs = adapter({ 'report.json': '{"owner":"user"}', 'report.md': 'existing markdown' });
  await assert.rejects(persistUnifiedReport(fs.api, 'report.json', 'report.md', 'staticAnalysis', {}), /not a SentinelAI report/);
  assert.equal(fs.files.get('report.md').toString(), 'existing markdown');
  const second = adapter();
  second.api.write = async (path, data) => { if (path === 'report.md') throw new Error('disk full'); second.files.set(path, Buffer.from(data)); };
  await assert.rejects(persistUnifiedReport(second.api, 'report.json', 'report.md', 'staticAnalysis', {}), /disk full/);
  assert.equal(second.files.has('report.json'), false);
  assert.equal(second.files.has('report.md'), false);
});

test('a foreign Markdown report is protected even when the JSON report is absent', async () => {
  const fs = adapter({ 'report.md': '# My Project Notes\nkeep me' });
  await assert.rejects(persistUnifiedReport(fs.api, 'report.json', 'report.md', 'staticAnalysis', {}), /Markdown report is not a SentinelAI report/);
  assert.equal(fs.files.has('report.json'), false);
  assert.equal(fs.files.get('report.md').toString(), '# My Project Notes\nkeep me');
});

test('runtime report persistence removes raw body and secret sentinels but preserves masked exposure context', async () => {
  const fs = adapter();
  const report = await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'projectValidation', {
    attacks: [{ response: { statusCode: 200, body: 'RAW_BODY_SENTINEL', bodyPreview: 'RAW_PREVIEW_SENTINEL' }, request: { headers: { Authorization: 'TOKEN_SENTINEL', Accept: 'text/html' } }, evidence: [{ type: 'response', content: 'RAW_EVIDENCE_SENTINEL' }], sensitiveData: [{ dataType: 'Email', maskedValue: 'a***@x', fieldPath: '$.email' }] }],
  });
  const json = fs.files.get('report.json').toString();
  assert.doesNotMatch(json, /RAW_BODY_SENTINEL|RAW_PREVIEW_SENTINEL|TOKEN_SENTINEL|RAW_EVIDENCE_SENTINEL/);
  assert.match(json, /\[REDACTED 19 chars\]/);
  assert.match(json, /a\*\*\*@x/);
  assert.doesNotMatch(renderProjectReportMarkdown(report), /RAW_BODY_SENTINEL|RAW_EVIDENCE_SENTINEL/);
});

test('retention is bounded and updates report files; delete is restricted to recognized SentinelAI reports', async () => {
  const { updatePersistedRetention, deleteOwnedReports } = require('../out/report-persistence.js');
  const fs = adapter();
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'staticAnalysis', { findings: [{ id: 'a', type: 'SQLi' }] });
  const updated = await updatePersistedRetention(fs.api, 'report.json', 'report.md', 45);
  assert.equal(updated.retentionDays, 45);
  assert.match(fs.files.get('report.md').toString(), /Retention preference: 45 days/);
  await assert.rejects(updatePersistedRetention(fs.api, 'report.json', 'report.md', 0), /1 and 365/);
  await deleteOwnedReports(fs.api, 'report.json', 'report.md');
  assert.equal(fs.files.has('report.json'), false);
  assert.equal(fs.files.has('report.md'), false);
  const foreign = adapter({ 'report.json': '{"owner":"user"}' });
  await assert.rejects(deleteOwnedReports(foreign.api, 'report.json', 'report.md'), /unrecognized JSON/);
  assert.equal(foreign.files.has('report.json'), true);
  const partial = adapter({ 'report.json': JSON.stringify({ format: 'sentinelai-project-report', schemaVersion: 3 }), 'report.md': '# SentinelAI Security Report\nold' });
  partial.api.delete = async path => { if (path === 'report.md') throw new Error('delete failed'); partial.files.delete(path); };
  await assert.rejects(deleteOwnedReports(partial.api, 'report.json', 'report.md'), /delete failed/);
  assert.equal(partial.files.has('report.json'), true, 'restore JSON if paired Markdown deletion fails');
});

test('SARIF export writes standard 2.1.0 results from persisted report findings only', async () => {
  const { exportPersistedSarif } = require('../out/report-persistence.js');
  const fs = adapter();
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'staticAnalysis', { findings: [{ id: 'rule-x', type: 'SQL Injection', severity: 'HIGH', file: 'src/db.js', line: 8, message: 'Unsafe query' }] });
  await exportPersistedSarif(fs.api, 'report.json', 'report.sarif');
  const sarif = JSON.parse(fs.files.get('report.sarif').toString());
  assert.equal(sarif.version, '2.1.0');
  assert.equal(sarif.runs[0].tool.driver.name, 'SentinelAI');
  assert.equal(sarif.runs[0].results[0].ruleId, 'rule-x');
  assert.equal(sarif.runs[0].results[0].locations[0].physicalLocation.region.startLine, 8);
});

test('running LLM checkpoints preserve completed static findings in JSON and Markdown', async () => {
  const fs = adapter();
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'staticAnalysis', { findings: [{ type: 'static finding' }] });
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'llmAnalysis', {
    status: 'running', reason: 'Local model is reviewing source.', findings: [],
    coverage: [{ check: 'llm', status: 'running' }],
  });
  const report = JSON.parse(fs.files.get('report.json').toString());
  assert.equal(report.sections.staticAnalysis.status, 'completed');
  assert.equal(report.sections.staticAnalysis.result.findings[0].type, 'static finding');
  assert.equal(report.sections.llmAnalysis.status, 'running');
  assert.match(fs.files.get('report.md').toString(), /Status: \*\*RUNNING\*\*/);
  assert.match(fs.files.get('report.md').toString(), /Analysis is in progress/);
});

test('legacy report migrates and extension host integration persists static, LLM, and Project Validation sections', async () => {
  const Module = require('node:module');
  const originalLoad = Module._load;
  const writes = new Map();
  const folder = { fsPath: '/workspace', path: '/workspace' };
  const job = { id: 'report-test-job', kind: 'scan', status: 'completed', events: [], result: {
    findings: [{ id: 'llm-1', source: 'ai', type: 'LLM finding' }], llmFindings: [{ id: 'llm-1', source: 'ai', type: 'LLM finding' }],
    staticFindings: [], filesScanned: 1, profile: 'source', llmUsed: true, llmEnabled: true, llmReason: 'Local model ran.',
    coverage: [{ check: 'source', status: 'tested' }], provenance: { mode: 'test' },
  } };
  const vscode = {
    workspace: {
      workspaceFolders: [{ uri: folder }], registerTextDocumentContentProvider: () => ({ dispose() {} }),
      fs: { readFile: async uri => { if (!writes.has(uri.fsPath)) throw Object.assign(new Error('missing'), { code: 'FileNotFound' }); return writes.get(uri.fsPath); },
        writeFile: async (uri, data) => writes.set(uri.fsPath, Buffer.from(data)), delete: async uri => writes.delete(uri.fsPath) },
      asRelativePath: uri => uri.fsPath.replace('/workspace/', ''),
    },
    Uri: { joinPath: (base, name) => ({ fsPath: `${base.fsPath}/${name}` }) },
    StatusBarAlignment: { Left: 1 }, window: { createStatusBarItem: () => ({ show() {}, text: '', tooltip: '', command: '' }), showWarningMessage() {} },
    commands: { registerCommand() { return { dispose() {} }; } },
  };
  const axios = {
    get: async () => ({ data: { job } }),
    post: async url => ({ data: url.endsWith('/sandbox/run') ? { mode: 'project-validation', attacks: [], validations: [], events: [], summary: {}, target: { url: 'http://127.0.0.1:3000' } } : { job } }),
    delete: async () => ({ data: { job } }),
  };
  Module._load = function(id, ...args) { return id === 'vscode' ? vscode : id === 'axios' ? axios : originalLoad.call(this, id, ...args); };
  process.env.SENTINELAI_HOST_TEST = '1';
  try {
    const extension = require('../out/extension.js');
    const result = await extension.activate({ subscriptions: [] });
    await result.runWorkbenchIntegration('http://127.0.0.1:3000', [{ path: 'app.js', content: 'const safe = true;' }]);
    const json = JSON.parse(writes.get('/workspace/sentinelai-report.json').toString());
    assert.equal(json.schemaVersion, 3);
    assert.equal(json.sections.staticAnalysis.status, 'completed');
    assert.equal(json.sections.llmAnalysis.status, 'completed');
    assert.equal(json.sections.llmAnalysis.result.findings[0].type, 'LLM finding');
    assert.equal(json.sections.projectValidation.status, 'completed');
    assert.match(writes.get('/workspace/sentinelai-report.md').toString(), /## Project Validation/);
  } finally { delete process.env.SENTINELAI_HOST_TEST; Module._load = originalLoad; }
});

test('failed validation is recorded without replacing previous successful static results', async () => {
  const { recordReportFailure, completeProjectReport, mergeProjectReport } = require('../out/project-report.js');
  const { persistUnifiedReport } = require('../out/report-persistence.js');
  const fs = adapter();
  await persistUnifiedReport(fs.api, 'report.json', 'report.md', 'staticAnalysis', { findings: [{ type: 'kept finding' }] });
  const old = JSON.parse(fs.files.get('report.json').toString());
  const failed = recordReportFailure(old, 'projectValidation', 'target unavailable');
  await fs.api.write('report.json', Buffer.from(JSON.stringify(failed)));
  await fs.api.write('report.md', Buffer.from(require('../out/project-report.js').renderProjectReportMarkdown(failed)));
  const report = JSON.parse(fs.files.get('report.json').toString());
  assert.equal(report.sections.staticAnalysis.status, 'completed');
  assert.equal(report.sections.staticAnalysis.result.findings[0].type, 'kept finding');
  assert.equal(report.sections.projectValidation.status, 'skipped');
  assert.match(report.sections.projectValidation.reason, /target unavailable/);
  assert.match(fs.files.get('report.md').toString(), /Not completed: target unavailable/);
  assert.equal(completeProjectReport(mergeProjectReport(report, 'staticAnalysis', { findings: [] })).sections.projectValidation.status, 'skipped');
});
