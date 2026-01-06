const { defineConfig } = require("cypress");

module.exports = defineConfig({
  defaultCommandTimeout: 10000,
  video: true,
  videosFolder: "cypress/videos",
  screenshotsFolder: "cypress/screenshots",
  reporter: 'cypress-mochawesome-reporter',
  env: {
    url : 'https://rahulshettyacademy.com/'
  }
  ,
  e2e: {
    
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    // specify the path under the cypress folder where your tests are located
    specPattern: 'cypress/integration/examples/*.js',
    
  },
});
