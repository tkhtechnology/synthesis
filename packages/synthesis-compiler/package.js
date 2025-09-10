Package.describe({
  name: 'cctech:synthesis-compiler',
  version: '1.3.13-dev.1',
  summary: 'Synthesis is meteor + polymer',
  git: 'https://github.com/tkhtechnology/synthesis',
  documentation: 'README.md',
});

Package.onUse((api) => {
  api.versionsFrom('1.3');
  api.use('ecmascript');
  api.use('babel-compiler@7.11.3');
  api.use('caching-compiler@2.0.0');
  api.mainModule('synthesis-compiler.js', 'server');
});

Package.onTest((api) => {
  api.use('ecmascript');
  api.use('tinytest');
  api.use('cctech:synthesis-compiler');
  api.mainModule('synthesis-compiler-tests.js');
});

Npm.depends({
  lodash: '4.17.4',
  polyclean: '1.3.1',
  parse5: '3.0.3',
});
