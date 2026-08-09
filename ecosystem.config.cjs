module.exports = {
  apps: [{
    name: 'borani',
    script: 'npx',
    args: 'serve . -l 3000',
    cwd: '/home/user/borani',
    watch: false,
    instances: 1,
    exec_mode: 'fork'
  }]
}
