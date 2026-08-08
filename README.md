# PortraitArt

PortraitArt is a local photo-to-art demo for XAMPP. It uses HTML, CSS, and browser JavaScript for the visual effects, with small PHP endpoints for saving generated images and connecting to a local Stable Diffusion WebUI API.

## Run Locally With XAMPP

1. Copy this folder into your Apache document root:

   ```text
   C:\xampp\htdocs\portraitart
   ```

2. Start Apache from the XAMPP Control Panel.

3. Open:

   ```text
   http://localhost:8088/portraitart/
   ```

   If your Apache uses the default port, open:

   ```text
   http://localhost/portraitart/
   ```

4. Upload a JPG, PNG, or WebP image in the browser and choose an art style.

5. Use **Download print image** to save the generated image from the browser.

6. Use **Save to app folder** to save PNG files into:

   ```text
   saved-images/
   ```

## Share Temporarily With Cloudflare Tunnel

Start XAMPP/Apache first, then run:

```powershell
cloudflared tunnel --url http://localhost:8088
```

Cloudflare will print a temporary public URL. Share that URL with:

```text
/portraitart/
```

Example:

```text
https://your-random-name.trycloudflare.com/portraitart/
```

Keep your computer, Apache, and cloudflared running while you share the site.

## Local AI Option

The local AI button expects Stable Diffusion WebUI with API enabled at:

```text
http://127.0.0.1:7860/sdapi/v1/img2img
```

Start Stable Diffusion WebUI with API support, for example:

```powershell
webui-user.bat --api
```

If the AI server is not running, the normal browser effects still work.

## GitHub Pages Notes

GitHub Pages can host the static parts of this project:

- `index.html`
- `assets/portraitart-local.css`
- `assets/portraitart-local.js`
- `sample_portrait.jpg`
- `vite.svg`

GitHub Pages cannot run PHP, so these features will not work there:

- saving images to `saved-images/`
- listing saved images
- local AI PHP bridge

For the full PHP version online, use PHP hosting or keep using Cloudflare Tunnel to share your local XAMPP server.

## Files

- `index.html` - main page
- `assets/portraitart-local.css` - styles
- `assets/portraitart-local.js` - browser photo effects and UI
- `save-image.php` - saves generated PNG files locally
- `list-images.php` - lists saved images
- `ai-status.php` - checks local AI API availability
- `ai-generate.php` - sends the current image to local Stable Diffusion WebUI
- `saved-images/` - local generated image output folder
