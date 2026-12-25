// Produce the single-file offline edition on stdout. No package install needed.
const fs = require('node:fs');
const path = require('node:path');
const read = (name, format = 'utf8') => fs.readFileSync(path.join(__dirname, name.split('?')[0]), format);
const html = read('index.html')
  .replace(/<link rel="preload"[^>]+>/g, '')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, name) => '<style>'+read(name)+'</style>')
  .replace(/<script src="([^"]+)"><\/script>/g, (_, name) => '<script>'+read(name)+'</script>')
  .replace(/assets\/(group|kitchen|baking)\.webp/g, name=>'data:image/webp;base64,'+read(name,'base64'));
process.stdout.write(html);
