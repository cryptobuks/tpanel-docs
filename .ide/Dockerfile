$:
  vscode:
  # 在云原生开发环境中安装npm依赖
    - services:
        - docker
      docker:
        build: 
          dockerfile: .ide/Dockerfile
      stages:
        - name: Install dependencies
          script: |
            npm i