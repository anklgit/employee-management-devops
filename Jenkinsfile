
pipeline {
    agent any

    environment {
        AWS_REGION = 'us-east-1'
        ECR_REPOSITORY = 'employee-management-devops'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('AWS Identity') {
            steps {
                sh '''
                    aws sts get-caller-identity
                '''
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    docker build -t employee-management-devops:${BUILD_NUMBER} .
                '''
            }
        }

        stage('ECR Login') {
            steps {
                sh '''
                    ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
                    ECR_REGISTRY="${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"

                    aws ecr get-login-password --region "$AWS_REGION" |
                    docker login --username AWS --password-stdin "$ECR_REGISTRY"
                '''
            }
        }

        stage('Push to ECR') {
            steps {
                sh '''
                    ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
                    ECR_REGISTRY="${ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"

                    docker tag employee-management-devops:${BUILD_NUMBER} \
                    "$ECR_REGISTRY/$ECR_REPOSITORY:${BUILD_NUMBER}"

                    docker tag employee-management-devops:${BUILD_NUMBER} \
                    "$ECR_REGISTRY/$ECR_REPOSITORY:latest"

                    docker push "$ECR_REGISTRY/$ECR_REPOSITORY:${BUILD_NUMBER}"
                    docker push "$ECR_REGISTRY/$ECR_REPOSITORY:latest"
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Docker image pushed to AWS ECR!'
        }
        failure {
            echo 'ERROR: Pipeline failed. Check Console Output.'
        }
    }
}
