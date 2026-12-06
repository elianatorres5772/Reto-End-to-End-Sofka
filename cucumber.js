const common = {
  requireModule: ['ts-node/register'],
  require: ['src/support/**/*.ts', 'src/steps/**/*.ts'],
};

module.exports = {
  default: {
    ...common,
    paths: ['features/**/*.feature'],
    format: ['progress-bar', 'html:reports/report.html', 'json:reports/report.json'],
  },
  e2e: {
    ...common,
    paths: ['features/e2e/**/*.feature'],
    format: ['progress-bar', 'html:reports/e2e-report.html'],
  },
  api: {
    ...common,
    paths: ['features/api/**/*.feature'],
    format: ['progress-bar', 'html:reports/api-report.html'],
  },
};