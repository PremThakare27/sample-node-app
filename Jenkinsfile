@Library('company-shared-library') _

standardPipeline([
    appName: 'sample-node-app',
    buildCommand: 'docker build -t sample-node-app:${BUILD_NUMBER} .',
    testCommand: 'docker run --rm sample-node-app:${BUILD_NUMBER} npm test',
    scanCommand: 'echo "Security scan completed for sample-node-app"',
    deployCommand: 'echo "Deploying sample-node-app using centralized Jenkins platform"'
])