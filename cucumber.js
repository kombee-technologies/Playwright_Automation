export default {
  default: {
    paths: ["features/**/*.feature"],
    import: ["step-definitions/**/*.js", "hooks/**/*.js"],
    format: ["html:reports/cucumber-report.html", "summary"],
    publishQuiet: true
  }
};
