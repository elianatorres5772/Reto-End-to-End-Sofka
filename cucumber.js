const serenity = ['@serenity-js/cucumber', 'reports/serenity-events.log'];

const common = {
  requireModule: ['ts-node/register'],
  require: ['src/support/**/*.ts', 'features/**/step-definitions/**/*.ts'],
};

module.exports = {
  default: {
    ...common,
    paths: ['features/**/*.feature'],
    format: [serenity, 'progress-bar', 'html:reports/report.html', 'json:reports/report.json'],
  },
  e2e: {
    ...common,
    paths: ['features/e2e/**/*.feature'],
    format: [serenity, 'progress-bar', 'html:reports/e2e-report.html'],
  },
  api: {
    ...common,
    paths: ['features/api/**/*.feature'],
    format: [serenity, 'progress-bar', 'html:reports/api-report.html'],
  },
};
