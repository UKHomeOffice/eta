'use strict';

const fs = require('node:fs');
const path = require('node:path');

const CATEGORIES = [
  { key: 'expected', label: 'Passed' },
  { key: 'unexpected', label: 'Failed' },
  { key: 'flaky', label: 'Flaky' },
  { key: 'skipped', label: 'Skipped' }
];

function parseExitCode(value) {
  const text = String(value);
  return /^(0|[1-9]\d{0,2})$/.test(text) && Number(text) <= 255 ? Number(text) : null;
}

function collectOutcomes(suites, outcomes = []) {
  if (!Array.isArray(suites)) {
    throw new Error('test suites are missing or invalid');
  }
  for (const suite of suites) {
    if (!suite || typeof suite !== 'object' ||
        (suite.specs !== undefined && !Array.isArray(suite.specs))) {
      throw new Error('test suites are invalid');
    }
    for (const spec of suite.specs || []) {
      if (!spec || !Array.isArray(spec.tests)) {
        throw new Error('test entries are missing or invalid');
      }
      for (const test of spec.tests) {
        if (!test || !CATEGORIES.some(category => category.key === test.status)) {
          throw new Error('test outcomes are missing or invalid');
        }
        outcomes.push(test.status);
      }
    }
    collectOutcomes(suite.suites === undefined ? [] : suite.suites, outcomes);
  }
  return outcomes;
}

function buildSummary(report, rawExitCode, buildNumber, readError) {
  const playwrightExitCode = parseExitCode(rawExitCode);
  const issues = [];
  if (playwrightExitCode === null) issues.push('Playwright exit status is missing or invalid');
  if (!buildNumber) issues.push('Drone build number is missing');
  if (readError) issues.push(readError);
  let counts = null;
  let percentages = null;
  let reported = null;
  let discovered = null;
  try {
    if (!report || typeof report !== 'object' || Array.isArray(report) ||
        !report.stats || typeof report.stats !== 'object' || !Array.isArray(report.errors)) {
      throw new Error('Playwright statistics or run errors are missing or invalid');
    }
    const outcomes = collectOutcomes(report.suites);
    discovered = outcomes.length;
    counts = {};
    for (const { key } of CATEGORIES) {
      const count = report.stats[key];
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error(`stats.${key} must be a non-negative integer`);
      }
      counts[key] = count;
    }
    reported = CATEGORIES.reduce((sum, { key }) => sum + counts[key], 0);
    if (!Number.isSafeInteger(reported) || discovered === 0) {
      throw new Error('no valid test outcomes were reported');
    }
    if (CATEGORIES.some(({ key }) =>
      counts[key] !== outcomes.filter(status => status === key).length)) {
      throw new Error('Playwright statistics do not match test outcomes');
    }
    if (playwrightExitCode === 0 && counts.unexpected > 0) {
      throw new Error('Playwright exited successfully despite unexpected test outcomes');
    }
    if (report.errors.length) {
      throw new Error(`${report.errors.length} Playwright run error(s); see build logs`);
    }
    percentages = Object.fromEntries(CATEGORIES.map(({ key }) =>
      [key, Number((counts[key] / discovered * 100).toFixed(1))]));
  } catch (error) {
    issues.push(error.message);
    counts = null;
    percentages = null;
    reported = null;
    discovered = null;
  }
  const valid = issues.length === 0;
  return {
    valid,
    testStatus: valid && playwrightExitCode === 0 ? 'Passed' : 'Failed',
    buildNumber: buildNumber || null,
    playwrightExitCode,
    counts,
    percentages,
    reported,
    discovered,
    issues
  };
}

function summaryText(summary) {
  if (!summary.counts || !summary.percentages ||
      summary.reported === null || summary.discovered === null) {
    return [
      'Passed: N/A No Of Tests: N/A',
      'Failed: N/A No Of Tests: N/A',
      'Flaky: N/A No Of Tests: N/A',
      'Skipped: N/A No Of Tests: N/A',
      'Total Results Reported: unknown',
      `Results: INVALID (${summary.issues.join('; ') || 'Playwright results are invalid'})`
    ].join('\n');
  }
  const lines = CATEGORIES.map(({ key, label }) =>
    `${label}: ${summary.percentages[key].toFixed(1)}% No Of Tests: ${summary.counts[key]}`);
  lines.push(`Total Results Reported: ${summary.reported} of ${summary.discovered}`);
  if (!summary.valid) lines.push(`Results: INVALID (${summary.issues.join('; ')})`);
  return lines.join('\n');
}

function makeSlackPayload(env, statusText, summaryJson, reportUrl) {
  const build = env.DRONE_BUILD_NUMBER || '';
  const match = /^([^:\r\n]+):(0|[1-9]\d{0,2})$/.exec(statusText);
  const exitCode = match && match[1] === build && build ? parseExitCode(match[2]) : null;
  let summary;
  try {
    summary = JSON.parse(summaryJson);
  } catch (error) {
    summary = null;
  }
  const matching = summary && exitCode !== null &&
    summary.buildNumber === build && summary.playwrightExitCode === exitCode;
  const countsValid = matching && summary.counts && summary.percentages &&
    Number.isSafeInteger(summary.discovered) && summary.discovered > 0 &&
    Number.isSafeInteger(summary.reported) && summary.reported === summary.discovered &&
    CATEGORIES.every(({ key }) =>
      Number.isSafeInteger(summary.counts[key]) && summary.counts[key] >= 0 &&
      summary.percentages[key] === Number((summary.counts[key] / summary.discovered * 100).toFixed(1))) &&
    CATEGORIES.reduce((sum, { key }) => sum + summary.counts[key], 0) === summary.reported &&
    (exitCode !== 0 || summary.counts.unexpected === 0);
  const valid = countsValid && summary.valid === true && Array.isArray(summary.issues) &&
    summary.issues.length === 0 &&
    summary.testStatus === (exitCode === 0 ? 'Passed' : 'Failed');
  const testStatus = valid && exitCode === 0 ? 'Passed' : 'Failed';
  const invalid = {
    counts: null,
    percentages: null,
    reported: null,
    discovered: null,
    issues: matching && Array.isArray(summary.issues) && summary.issues.length &&
      summary.issues.every(issue => typeof issue === 'string') ? summary.issues :
      ['Playwright status or results are missing, invalid, or belong to another build']
  };
  let environment = env.NIGHTLY_E2E_BASE_URL || 'unavailable';
  if (env.NIGHTLY_E2E_BASE_URL && !/^https?:\/\//.test(environment)) {
    environment = `https://${environment}`;
  }
  const link = /^https:\/\/[^\s<>]+$/.test(reportUrl) ?
    `<${reportUrl}|View Test Report> (downloads the single-file HTML report; open it in a browser)` :
    `<${env.DRONE_BUILD_LINK || ''}|View Drone Build> (Allure report unavailable; see build logs)`;
  const preview = [
    '****************** Start of ETA Test Report ******************',
    'Nightly Playwright Tests',
    `Status: ${testStatus}`
  ].join('\n');
  const report = [
    'Service Name: ETA',
    'Service Abbreviation: ETA',
    `Status: ${env.DRONE_BUILD_STATUS || 'unknown'}`,
    `Branch: ${env.DRONE_BRANCH || 'unknown'}`,
    `Environment: ${environment}`,
    `Build: <${env.DRONE_BUILD_LINK || ''}|#${build || 'unknown'}>`,
    `Test Status: ${testStatus}`,
    '',
    'Test Results:',
    summaryText(valid ? summary : invalid),
    '',
    link,
    '****************** End of ETA Test Report ******************'
  ].join('\n');
  const gifPrefix = 'https://slack-imgs.com/?c=1&o1=ro&url=https%3A%2F%2Fmedia.giphy.com%2Fmedia%2F';
  const passGif = `${gifPrefix}xT5LMMETA7GN69gE7u%2Fgiphy.gif`;
  const failGif = `${gifPrefix}gXF3P4m5CMPTy%2Fgiphy.gif`;
  return {
    text: preview,
    mrkdwn: false,
    attachments: [{
      color: testStatus === 'Passed' ? 'good' : 'danger',
      fallback: preview,
      text: report,
      mrkdwn_in: ['text'],
      image_url: testStatus === 'Passed' ? passGif : failGif
    }]
  };
}

function readOptional(file) {
  try {
    return fs.readFileSync(file, 'utf8').trim();
  } catch (error) {
    if (error.code === 'ENOENT') return '';
    throw error;
  }
}

function slackMain(dir) {
  const build = process.env.DRONE_BUILD_NUMBER;
  if (!dir || !build) throw new Error('Artifact directory and DRONE_BUILD_NUMBER are required');
  const payload = makeSlackPayload(process.env,
    readOptional(path.join(dir, 'nightly-playwright-exit-code.txt')),
    readOptional(path.join(dir, 'nightly-playwright-summary.json')),
    readOptional(path.join(dir, `nightly-allure-report-url-${build}.txt`)));
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function main() {
  const [inputPath, textOutputPath, rawExitCode, jsonOutputPath, buildNumber] = process.argv.slice(2);
  if (!inputPath || !textOutputPath || !jsonOutputPath || !buildNumber) {
    process.stderr.write(
      'Usage: node bin/summarise_playwright_report.js <playwright-json> <summary-txt> ' +
      '<playwright-exit-code> <summary-json> <build-number>\n'
    );
    process.exitCode = 1;
    return;
  }
  let report;
  let readError;
  try {
    report = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  } catch (error) {
    readError = `unable to read Playwright results: ${error.message}`;
  }
  const summary = buildSummary(report, rawExitCode, buildNumber, readError);
  const text = summaryText(summary);
  fs.writeFileSync(textOutputPath, `${text}\n`, 'utf8');
  fs.writeFileSync(jsonOutputPath, `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
  process.stdout.write(`${text}\n`);
  if (!summary.valid) process.exitCode = 1;
}

if (require.main === module) {
  if (process.argv[2] === '--slack') slackMain(process.argv[3]);
  else main();
}
module.exports = { buildSummary, summaryText, makeSlackPayload };
