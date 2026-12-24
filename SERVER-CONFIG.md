# Server configuration

ArchitectUI Angular is a single-page app. An address such as `/dashboards/analytics` exists only inside the app, so a web server that looks for a file with that name answers 404 when somebody opens the address directly or reloads the page. The server has to answer every unknown address with `index.html`.

All examples use the subfolder `/architectui-angular-free/`. Replace it with your own folder.

## 1. Build for the right address

| Where the app lives | Command |
|---------------------|---------|
| Web root, `https://example.com/` | `npm run build` |
| The demo folder, `https://example.com/architectui-angular-free/` | `npm run build:prod` |
| Any other folder, `https://example.com/admin/` | `npm run build -- --base-href /admin/` |

Upload everything inside `dist/architectui-angular-free/browser/`, including the hidden file `.htaccess` if you use Apache.

## 2. Configure the server

### Apache

The build already contains an `.htaccess` file (source: `src/.htaccess`). It works in the web root and in any subfolder. The server needs `mod_rewrite` and permission to read the file:

```apache
<Directory "/var/www/html/architectui-angular-free">
    AllowOverride All
    Require all granted
</Directory>
```

### Nginx

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/html;
    index index.html;

    location /architectui-angular-free/ {
        try_files $uri $uri/ /architectui-angular-free/index.html;
    }
}
```

For the web root use `location / { try_files $uri $uri/ /index.html; }`.

### Node.js with Express 4 or 5

```javascript
const express = require('express');
const path = require('path');

const app = express();
const folder = path.join(__dirname, 'architectui-angular-free');

app.use('/architectui-angular-free', express.static(folder));
app.use('/architectui-angular-free', (req, res) => {
  res.sendFile(path.join(folder, 'index.html'));
});

app.listen(3000);
```

### IIS

Install the URL Rewrite module and put this `web.config` next to `index.html`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="Angular Routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/architectui-angular-free/index.html" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
```

## 3. Test it

Open `/architectui-angular-free/dashboards/analytics` directly and reload the page. Both must show the dashboard.

## Troubleshooting

- **The page is blank and the browser console shows 404 for the `.js` files.** The base address is wrong. Check `<base href="...">` in the uploaded `index.html` and build again with the right `--base-href`.
- **The start page works, a reload on another page gives 404.** The rewrite is not active. On Apache check `apache2ctl -M | grep rewrite` and `AllowOverride All`; also check that `.htaccess` was uploaded.
- **Apache answers 500.** Look at the Apache error log; it names the line it does not accept.
