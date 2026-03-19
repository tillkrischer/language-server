#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-var-requires */
require('source-map-support').install()
const { CucumberLanguageServer } = require('../dist/cjs/src/CucumberLanguageServer')
const { NodeFiles } = require('../dist/cjs/src/node/NodeFiles')
const { NodeParserAdapter } = require('@tillkrischer/cucumber-language-service/node')
const { version } = require('../dist/cjs/src/version')
const { createConnection, ProposedFeatures, TextDocuments } = require('vscode-languageserver/node')
const { TextDocument } = require('vscode-languageserver-textdocument')

const connection = createConnection(ProposedFeatures.all)
const documents = new TextDocuments(TextDocument)

new CucumberLanguageServer(
  connection,
  documents,
  new NodeParserAdapter(),
  (rootUri) => new NodeFiles(rootUri),
  () => undefined
)

connection.listen()

// Don't die on unhandled Promise rejections
process.on('unhandledRejection', (reason, p) => {
  connection.console.error(
    `Cucumber Language Server ${version}: Unhandled Rejection at promise: ${p}, reason: ${reason}`
  )
})
