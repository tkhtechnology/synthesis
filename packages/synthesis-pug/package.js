Package.describe({
  name: 'cctech:synthesis-pug',
  version: '1.3.11-dev.1',
  summary: 'Synthesis is meteor + polymer',
  git: 'https://github.com/tkhtechnology/synthesis',
  documentation: 'README.md',
});

Package.onUse((api) => {
  api.versionsFrom('1.3');
  api.use('ecmascript');
  api.use('isobuild:compiler-plugin@1.0.0');
  api.addFiles('synthesis-client.js', 'client');
  api.export('Synthesis', ['client']);
});

Package.onTest((api) => {
  api.use('ecmascript');
  api.use('tinytest');
  api.use('cctech:synthesis-pug');
  api.mainModule('synthesis-pug-tests.js');
});


Package.registerBuildPlugin({
  name: 'synthesis-pug',
  use: [
    'cctech:synthesis-compiler@1.3.13-dev.1',
    'caching-html-compiler@2.0.0',
    'ecmascript@0.4.1',
  ],
  sources: [
    'plugin/synthesis.js',
  ],
  npmDependencies: {
    pug: '2.0.0-beta6',
  },
});
