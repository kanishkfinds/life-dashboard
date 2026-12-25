// Produce the single-file offline edition on stdout. No package install needed.
const fs = require('node:fs');
const path = require('node:path');
const read = (name, format = 'utf8') => fs.readFileSync(path.join(__dirname, name), format);
const html = read('index.html')
  .replace(/<link rel="preload"[^>]+>/g, '')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, name) => '<style>'+read(name)+'</style>')
  .replace('../assets/popi.png', () => 'data:image/png;base64,'+read('assets/popi.png','base64'))
  .replace(/<script src="([^"]+)"><\/script>/g, (_, name) => '<script>'+read(name)+'</script>');
process.stdout.write(html);
