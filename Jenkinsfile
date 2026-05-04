pipeline {
    agent { label 'linux-agent' }

    environment {
        SLACK_WEBHOOK = credentials('slack-webhook')
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/your-repo.git'
            }
        }

        stage('Build') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test') {
            parallel {

                stage('Unit Tests') {
                    steps {
                        sh 'npm test -- --testPathPattern=unit'
                        junit 'test-results/unit.xml'
                    }
                }

                stage('Integration Tests') {
                    steps {
                        sh 'npm test -- --testPathPattern=integration'
                        junit 'test-results/integration.xml'
                    }
                }
            }
        }

        stage('Package') {
            steps {
                sh 'zip -r app.zip .'
            }
        }

        stage('Deploy') {
            steps {
                sh 'echo Deploying app...'
            }
        }
    }

    post {

        always {
            archiveArtifacts artifacts: 'app.zip', fingerprint: true
        }

        success {
            sh "curl -X POST -H 'Content-type: application/json' \
            --data '{\"text\":\"Build SUCCESS: ${env.BUILD_URL}\"}' $SLACK_WEBHOOK"
        }

        failure {
            sh "curl -X POST -H 'Content-type: application/json' \
            --data '{\"text\":\"Build FAILED at ${env.STAGE_NAME}\"}' $SLACK_WEBHOOK"
        }
    }
}