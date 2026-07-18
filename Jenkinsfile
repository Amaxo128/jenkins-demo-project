pipeline {
    agent any

    environment {
        IMAGE_NAME = "jenkins-demo-project"
        IMAGE_TAG  = "${env.BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            agent {
                docker { image 'node:20-alpine'; reuseNode true }
            }
            steps {
                sh 'npm ci'
            }
        }

        stage('Run tests') {
            agent {
                docker { image 'node:20-alpine'; reuseNode true }
            }
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker image') {
            steps {
                sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
            }
        }

        stage('Smoke test container') {
            steps {
                sh """
                    docker run -d --rm --name demo-${BUILD_NUMBER} -p 3000:3000 ${IMAGE_NAME}:${IMAGE_TAG}
                    sleep 3
                    curl -f http://localhost:3000/health
                    docker stop demo-${BUILD_NUMBER}
                """
            }
        }
    }

    post {
        success {
            echo "Build #${env.BUILD_NUMBER} succeeded — image ${IMAGE_NAME}:${IMAGE_TAG} built and smoke-tested."
        }
        failure {
            echo "Build #${env.BUILD_NUMBER} failed — check the stage logs above."
        }
        always {
            cleanWs()
        }
    }
}
