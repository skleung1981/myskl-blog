pipeline {
  agent any
  tools {
    nodejs 'DEFAULT_NODEJS'
  }
  environment {
    npm_config_cache = "${env.WORKSPACE}/.npm"
    CI = 'true'
    OUT = 'dist/myskl-blog/browser'
  }

  stages {
    stage('Select environment') {
      steps {
        script {
          if (env.TAG_NAME?.startsWith('v')) {
            env.DEPLOY_ENV = 'prod'
            env.BUCKET     = 'myskl-blog-prod-site-785139344768'
            env.DIST       = 'E3PDLHG0M7TKSA'
          } else {
            env.DEPLOY_ENV = 'dev'
            env.BUCKET     = 'myskl-blog-dev-site-785139344768'
            env.DIST       = 'E38RBKXBPIPU0G'
          }
          env.ROLE = "myskl-blog-${env.DEPLOY_ENV}-deploy"
          echo "Deploying to ${env.DEPLOY_ENV}: bucket=${env.BUCKET}, role=${env.ROLE}"
        }
      }
    }
    stage('Check Node') {
      steps {
        sh 'node --version'
        sh 'npm --version'
      }
    }
    stage('Install') {
      steps {
        sh 'npm ci --no-audit --no-fund'
      }
    }
    stage('Test') {
      steps {
        sh 'npm test -- --watch=false'
      }
    }
    // Build using environment (either dev or prod)
    stage('Build') {
      steps {
        sh "npm run build:${env.DEPLOY_ENV}"
      }
    }

    stage('Deploy to S3') {
      when {
        anyOf {
          branch 'main'
          tag 'v*'
        }
      }
      steps {
        sh 'test -f "$OUT/index.html" || { echo "Build output not found in $OUT"; exit 1; }'
        withAWS(credentials: 'jenkins-aws',
                region: 'eu-west-1',
                role: env.ROLE,
                roleAccount: '785139344768',
                roleSessionName: "jenkins-${env.BUILD_NUMBER}") {

          s3Upload(bucket: env.BUCKET, workingDir: env.OUT,
                   includePathPattern: '**/*', excludePathPattern: 'index.html',
                   cacheControl: 'public, max-age=31536000, immutable')

          s3Upload(bucket: env.BUCKET, workingDir: env.OUT,
                   includePathPattern: 'index.html',
                   cacheControl: 'no-cache')

          cfInvalidate(distribution: env.DIST, paths: ['/index.html'])
        }
      }
    }

  }
  post {
    success {
      archiveArtifacts artifacts: 'dist/**/*', fingerprint: true, allowEmptyArchive: true
    }
  }
}
