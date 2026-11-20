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

          // Upload order matters: assets first, HTML last, so a page never
          // references a chunk that is not in the bucket yet.

          // 1. Hashed build output (file names change every build) -> cache forever.
          s3Upload(bucket: env.BUCKET, workingDir: env.OUT,
                   includePathPattern: '**/*.js,**/*.css,media/**',
                   cacheControl: 'public, max-age=31536000, immutable')

          // 2. Un-hashed static files from public/ (images, favicon, ...) -> cache 1 day,
          //    since replacing a file under the same name must show up eventually.
          s3Upload(bucket: env.BUCKET, workingDir: env.OUT,
                   includePathPattern: '**/*',
                   excludePathPattern: '**/*.html,**/*.js,**/*.css,media/**',
                   cacheControl: 'public, max-age=86400')

          // 3. Every prerendered page (index.html, homelab/index.html, index.csr.html, ...)
          //    -> always revalidate so a deploy is visible immediately.
          s3Upload(bucket: env.BUCKET, workingDir: env.OUT,
                   includePathPattern: '**/*.html',
                   cacheControl: 'no-cache')

          // '/*' counts as a single invalidation path, and covers every page and static file.
          cfInvalidate(distribution: env.DIST, paths: ['/*'])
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
