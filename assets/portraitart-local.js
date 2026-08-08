(function(){
  const styles = [
    {name:"Bold Line Illustration", category:"Popular", effect:"sketch", desc:"Clean confident linework"},
    {name:"Coloring Page", category:"Popular", effect:"sketch", desc:"Printable black-and-white outline"},
    {name:"Cartoon Illustration", category:"Cartoon", effect:"pop", desc:"Bright character-like portrait"},
    {name:"Cartoon 3D", category:"Cartoon", effect:"pop", desc:"Rounded animated finish"},
    {name:"Studio Ghibli", category:"Cartoon", effect:"watercolor", desc:"Soft cinematic illustration"},
    {name:"Warm Illustration", category:"Illustration", effect:"watercolor", desc:"Editorial warm portrait style"},
    {name:"Watercolor Illustration", category:"Illustration", effect:"watercolor", desc:"Light illustration wash"},
    {name:"Vector Illustration", category:"Illustration", effect:"pop", desc:"Crisp color blocks"},
    {name:"Bold Line", category:"Line Style", effect:"sketch", desc:"Strong graphic outlines"},
    {name:"Line Art", category:"Line Style", effect:"sketch", desc:"Minimal line portrait"},
    {name:"Continuous Line", category:"Line Style", effect:"sketch", desc:"Single-line inspired drawing"},
    {name:"Pencil Sketch", category:"Sketch", effect:"sketch", desc:"Detailed graphite look"},
    {name:"Ink Sketch", category:"Sketch", effect:"sketch", desc:"High contrast hand-drawn look"},
    {name:"Charcoal Sketch", category:"Sketch", effect:"sketch", desc:"Soft dark tonal sketch"},
    {name:"Watercolor Painting", category:"Watercolor", effect:"watercolor", desc:"Dreamy wet pigment feel"},
    {name:"Line and Wash", category:"Watercolor", effect:"watercolor", desc:"Ink lines with soft color"},
    {name:"Oil Painting", category:"Painting", effect:"oil", desc:"Rich color and painterly texture"},
    {name:"Cubism", category:"Painting", effect:"pop", desc:"Geometric painting study"},
    {name:"Vintage Realism", category:"Painting", effect:"oil", desc:"Classic warm portrait tone"},
    {name:"Chinese Ink", category:"Cultural", effect:"sketch", desc:"Brush-inspired monochrome"},
    {name:"Warli", category:"Cultural", effect:"sketch", desc:"Folk-art inspired pattern"},
    {name:"Tribal Art", category:"Cultural", effect:"pop", desc:"Bold cultural motif"},
    {name:"Caricature Painting", category:"Caricature", effect:"pop", desc:"Playful character treatment"},
    {name:"Caricature Drawing", category:"Caricature", effect:"sketch", desc:"Expressive exaggerated sketch"},
    {name:"Marble Sculpture", category:"Sculpture", effect:"sketch", desc:"Gallery-style stone finish"},
    {name:"Murano Glass", category:"Sculpture", effect:"watercolor", desc:"Glossy sculptural color"},
    {name:"Amigurumi Doll", category:"Craft", effect:"pop", desc:"Soft handmade character look"},
    {name:"Paper Cutting", category:"Craft", effect:"pop", desc:"Layered cut-paper style"},
    {name:"Neon Light", category:"Craft", effect:"pop", desc:"High-energy glowing portrait"}
  ];

  const popularNames = new Set(["Bold Line Illustration","Coloring Page","Cartoon Illustration","Watercolor Illustration","Warm Illustration","Oil Painting","Ink Sketch","Caricature Painting","Studio Ghibli","Warli","Marble Sculpture","Amigurumi Doll"]);
  const grid = document.getElementById('exampleGrid');
  const tabs = Array.from(document.querySelectorAll('.tabs button'));
  const cloud = document.querySelector('.style-cloud');
  const heading = document.querySelector('#examples .section-heading h2');
  const subheading = document.querySelector('#examples .section-heading p');
  const input = document.getElementById('photoInput');
  const canvas = document.getElementById('previewCanvas');
  const buttons = Array.from(document.querySelectorAll('[data-effect]'));
  const status = document.getElementById('formStatus');
  const savedGrid = document.getElementById('savedGrid');
  const savedCount = document.getElementById('savedCount');
  const refreshSaved = document.getElementById('refreshSaved');
  const downloadButton = document.getElementById('downloadArt');
  const saveButton = document.getElementById('saveArt');
  const printSize = document.getElementById('printSize');
  const effectStrength = document.getElementById('effectStrength');
  const brightnessControl = document.getElementById('brightnessControl');
  const contrastControl = document.getElementById('contrastControl');
  const saturationControl = document.getElementById('saturationControl');
  const effectStrengthValue = document.getElementById('effectStrengthValue');
  const brightnessValue = document.getElementById('brightnessValue');
  const contrastValue = document.getElementById('contrastValue');
  const saturationValue = document.getElementById('saturationValue');
  const resetAdjustments = document.getElementById('resetAdjustments');
  const aiStatus = document.getElementById('aiStatus');
  const aiStylePrompt = document.getElementById('aiStylePrompt');
  const aiDenoise = document.getElementById('aiDenoise');
  const aiDenoiseValue = document.getElementById('aiDenoiseValue');
  const aiSteps = document.getElementById('aiSteps');
  const aiStepsValue = document.getElementById('aiStepsValue');
  const generateAiArt = document.getElementById('generateAiArt');
  const sampleSrc = '/portraitart/sample_portrait.jpg';
  let image = new Image();
  let currentEffect = 'oil';
  let selectedStyle = 'Oil Painting';

  function stylesFor(category){
    return category === 'Popular' ? styles.filter(style => popularNames.has(style.name)) : styles.filter(style => style.category === category);
  }

  function setMessage(message){
    if (status) status.textContent = message;
  }

  function setEffect(effect){
    currentEffect = effect;
    buttons.forEach(item => item.classList.toggle('active', item.dataset.effect === effect));
    applyEffect();
  }

  function selectStyle(style){
    selectedStyle = style.name;
    setEffect(style.effect);
    document.querySelectorAll('.example-card').forEach(card => card.classList.toggle('selected', card.dataset.style === style.name));
    setMessage(`${style.name} applied locally. Upload your own photo or pick another style.`);
    document.getElementById('start')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function styleSlug(name){
    return `style-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  }

  function renderCloud(category){
    if (!cloud) return;
    cloud.innerHTML = stylesFor(category).map(style => `<button type="button" data-style="${style.name}">${style.name}</button>`).join('');
    cloud.querySelectorAll('[data-style]').forEach(button => {
      button.addEventListener('click', () => {
        const style = styles.find(item => item.name === button.dataset.style);
        if (style) selectStyle(style);
      });
    });
  }

  function renderGrid(category){
    if (!grid) return;
    const visible = stylesFor(category);
    if (heading) heading.textContent = category === 'Popular' ? 'Explore 80+ Art Styles' : `${category} Art Styles`;
    if (subheading) subheading.textContent = 'Click a style and the local preview changes immediately.';
    grid.innerHTML = visible.map(style => `<button type="button" class="example-card" data-style="${style.name}"><div class="art ${style.effect} ${styleSlug(style.name)}" role="img" aria-label="${style.name} example"></div><h3>${style.name}</h3><p>${style.desc}</p></button>`).join('');
    grid.querySelectorAll('[data-style]').forEach(card => {
      card.addEventListener('click', () => {
        const style = styles.find(item => item.name === card.dataset.style);
        if (style) selectStyle(style);
      });
    });
  }

  function setCategory(category){
    tabs.forEach(tab => tab.classList.toggle('active', tab.textContent.trim() === category));
    renderCloud(category);
    renderGrid(category);
    setMessage(`${category} styles shown. Click any style to apply it to the preview.`);
  }

  function getExportSize(){
    const value = printSize ? printSize.value : '8x10';
    if (value === 'original') {
      const maxSide = 6000;
      const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
      return { width: Math.max(1, Math.round(image.naturalWidth * scale)), height: Math.max(1, Math.round(image.naturalHeight * scale)), label: 'original-size' };
    }
    const sizes = {
      '4x6': { width: 1200, height: 1800, label: '4x6-300dpi' },
      '8x10': { width: 2400, height: 3000, label: '8x10-300dpi' },
      '11x14': { width: 3300, height: 4200, label: '11x14-300dpi' },
      '16x20': { width: 3840, height: 4800, label: '16x20-240dpi' }
    };
    return sizes[value] || sizes['8x10'];
  }

  function fitImage(targetCanvas){
    const ratio = Math.min(targetCanvas.width / image.naturalWidth, targetCanvas.height / image.naturalHeight);
    const w = image.naturalWidth * ratio;
    const h = image.naturalHeight * ratio;
    return { x: (targetCanvas.width - w) / 2, y: (targetCanvas.height - h) / 2, w, h };
  }

  function posterize(value, levels){
    const step = 255 / (levels - 1);
    return Math.round(Math.round(value / step) * step);
  }

  function clampChannel(value){
    return Math.max(0, Math.min(255, value));
  }

  function numberFrom(control, fallback){
    return control ? Number(control.value) : fallback;
  }

  function getAdjustments(){
    return {
      strength: numberFrom(effectStrength, 80) / 100,
      brightness: numberFrom(brightnessControl, 0),
      contrast: numberFrom(contrastControl, 10),
      saturation: numberFrom(saturationControl, 15)
    };
  }

  function updateAdjustmentLabels(){
    if (effectStrengthValue) effectStrengthValue.textContent = `${numberFrom(effectStrength, 80)}%`;
    if (brightnessValue) brightnessValue.textContent = `${numberFrom(brightnessControl, 0)}`;
    if (contrastValue) contrastValue.textContent = `${numberFrom(contrastControl, 10)}`;
    if (saturationValue) saturationValue.textContent = `${numberFrom(saturationControl, 15)}`;
  }

  function tuneChannel(value, average, adjustments){
    let tuned = value + adjustments.brightness * 2;
    tuned = (tuned - 128) * (1 + adjustments.contrast / 100) + 128;
    tuned = average + (tuned - average) * (1 + adjustments.saturation / 100);
    return clampChannel(tuned);
  }

  function selectedLook(){
    const name = selectedStyle.toLowerCase();
    if (name.includes('coloring')) return 'coloring';
    if (name.includes('bold line')) return 'bold-line';
    if (name.includes('line art') || name.includes('continuous')) return 'line-art';
    if (name.includes('pencil')) return 'pencil';
    if (name.includes('charcoal')) return 'charcoal';
    if (name.includes('ink') || name.includes('chinese ink')) return 'ink';
    if (name.includes('ghibli')) return 'ghibli';
    if (name.includes('warm')) return 'warm';
    if (name.includes('watercolor')) return 'watercolor';
    if (name.includes('vector')) return 'vector';
    if (name.includes('neon')) return 'neon';
    if (name.includes('cubism')) return 'cubism';
    if (name.includes('cartoon')) return 'cartoon';
    if (name.includes('vintage')) return 'vintage';
    return currentEffect;
  }

  function renderArtwork(targetCanvas, includeLabel){
    if (!targetCanvas || !image.complete || !image.naturalWidth) return false;
    const ctx = targetCanvas.getContext('2d', { willReadFrequently: true });
    const fitted = fitImage(targetCanvas);
    ctx.clearRect(0,0,targetCanvas.width,targetCanvas.height);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,targetCanvas.width,targetCanvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, fitted.x, fitted.y, fitted.w, fitted.h);

    const frame = ctx.getImageData(0,0,targetCanvas.width,targetCanvas.height);
    const data = frame.data;
    const copy = new Uint8ClampedArray(data);
    const adjustments = getAdjustments();
    const look = selectedLook();
    for (let i=0;i<data.length;i+=4){
      const r=copy[i], g=copy[i+1], b=copy[i+2];
      const avg=(r+g+b)/3;
      const left = Math.max(0, i - 4);
      const right = Math.min(copy.length - 4, i + 4);
      const neighbor = (copy[left]+copy[left+1]+copy[left+2]+copy[right]+copy[right+1]+copy[right+2]) / 6;
      const edge = Math.abs(avg - neighbor);
      let effectR = r, effectG = g, effectB = b, effectA = copy[i+3];

      if (look === 'coloring') {
        const ink = edge > 10 || avg < 138 ? 18 : 255;
        effectR = effectG = effectB = ink;
      } else if (look === 'bold-line' || look === 'line-art') {
        const ink = edge > (look === 'bold-line' ? 7 : 13) || avg < 115 ? 20 : 248;
        effectR = effectG = effectB = ink;
      } else if (look === 'pencil') {
        const tone = 232 - Math.min(190, edge * 7 + (255 - avg) * 0.34);
        effectR = effectG = effectB = tone;
      } else if (look === 'charcoal') {
        const tone = 210 - Math.min(205, edge * 10 + (255 - avg) * 0.72);
        effectR = effectG = effectB = tone;
      } else if (look === 'ink') {
        const tone = edge > 12 ? 12 : posterize(avg * 0.82, 5);
        effectR = effectG = effectB = tone;
      } else if (look === 'ghibli') {
        effectR = Math.min(255, posterize(r * 1.08 + 32, 7));
        effectG = Math.min(255, posterize(g * 1.02 + 38, 7));
        effectB = Math.min(255, posterize(b * 0.94 + 48, 7));
      } else if (look === 'warm') {
        effectR = Math.min(255, r * 1.2 + 38);
        effectG = Math.min(255, g * 1.02 + 20);
        effectB = Math.max(0, b * 0.72 + 8);
      } else if (look === 'watercolor') {
        effectR = Math.min(255, r*0.78 + 68);
        effectG = Math.min(255, g*0.92 + 52);
        effectB = Math.min(255, b*1.16 + 42);
        effectA = 236;
      } else if (look === 'vector') {
        effectR = posterize(r * 1.22 + 12, 3);
        effectG = posterize(g * 1.1 + 8, 3);
        effectB = posterize(b * 1.35 + 18, 3);
      } else if (look === 'neon') {
        effectR = edge > 13 ? 255 : posterize(r * 0.45 + 34, 4);
        effectG = edge > 13 ? 30 : posterize(g * 0.7 + 8, 4);
        effectB = edge > 13 ? 210 : posterize(b * 1.45 + 24, 4);
      } else if (look === 'cubism') {
        effectR = posterize(r * 1.35 + (i % 17) * 4, 4);
        effectG = posterize(g * 0.9 + (i % 11) * 5, 4);
        effectB = posterize(b * 1.28 + (i % 7) * 8, 4);
      } else if (look === 'cartoon' || currentEffect === 'pop') {
        effectR = posterize(r*1.34 + 20, 4);
        effectG = posterize(g*1.14 + 12, 4);
        effectB = posterize(b*1.42 + 20, 4);
      } else if (look === 'vintage') {
        effectR = posterize(avg * 1.12 + 42, 7);
        effectG = posterize(avg * 0.96 + 24, 7);
        effectB = posterize(avg * 0.72 + 8, 7);
      } else {
        effectR = posterize(Math.min(255,r*1.3+28), 6);
        effectG = posterize(Math.min(255,g*1.08+16), 6);
        effectB = posterize(Math.max(0,b*.72), 6);
      }

      const mixedR = r + (effectR - r) * adjustments.strength;
      const mixedG = g + (effectG - g) * adjustments.strength;
      const mixedB = b + (effectB - b) * adjustments.strength;
      const mixedAvg = (mixedR + mixedG + mixedB) / 3;
      data[i] = tuneChannel(mixedR, mixedAvg, adjustments);
      data[i+1] = tuneChannel(mixedG, mixedAvg, adjustments);
      data[i+2] = tuneChannel(mixedB, mixedAvg, adjustments);
      data[i+3] = effectA;
    }
    ctx.putImageData(frame,0,0);

    const scale = Math.max(1, targetCanvas.width / 640);
    if(currentEffect==='oil'){
      ctx.globalAlpha = look === 'vintage' ? 0.08 : 0.24;
      ctx.fillStyle = '#3b2f21';
      for(let y=0;y<targetCanvas.height;y+=Math.round(10*scale)){ ctx.fillRect(0,y,targetCanvas.width,Math.max(1,Math.round(2*scale))); }
      ctx.globalAlpha = 1;
    } else if(currentEffect==='watercolor'){
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#ffffff';
      for(let x=0;x<targetCanvas.width;x+=Math.round(24*scale)){ ctx.beginPath(); ctx.arc(x, (x*1.7)%targetCanvas.height, 34*scale, 0, Math.PI*2); ctx.fill(); }
      ctx.globalAlpha = 1;
    } else if(currentEffect==='pop'){
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#ff2d75';
      for(let x=0;x<targetCanvas.width;x+=Math.round(32*scale)){ for(let y=0;y<targetCanvas.height;y+=Math.round(32*scale)){ ctx.fillRect(x,y,12*scale,12*scale); } }
      ctx.globalAlpha = 1;
    }

    if (includeLabel) {
      const labelHeight = Math.max(36, Math.round(targetCanvas.height * 0.085));
      const fontSize = Math.max(17, Math.round(labelHeight * 0.34));
      const labelWidth = Math.min(targetCanvas.width - 36, Math.round(26*scale + selectedStyle.length * fontSize * 0.56));
      ctx.fillStyle = 'rgba(17,24,39,.78)';
      ctx.fillRect(18*scale, targetCanvas.height - labelHeight - 18*scale, labelWidth, labelHeight);
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${fontSize}px system-ui`;
      ctx.textAlign = 'left';
      ctx.fillText(selectedStyle, 32*scale, targetCanvas.height - 18*scale - labelHeight/2 + fontSize/3);
    }
    return true;
  }

  function applyEffect(){
    renderArtwork(canvas, true);
  }

  function renderSavedImages(images){
    if (!savedGrid || !savedCount) return;
    savedCount.textContent = images.length ? `${images.length} saved image${images.length === 1 ? '' : 's'}.` : 'No saved images yet.';
    savedGrid.innerHTML = images.length ? images.map(item => `
      <article class="saved-card">
        <a href="${item.url}" target="_blank" rel="noopener">
          <img src="${item.url}" alt="Saved PortraitArt image">
        </a>
        <div>
          <strong>${item.name}</strong>
          <span>${item.width || '?'} x ${item.height || '?'} px</span>
          <span>${item.modified}</span>
          <a href="${item.url}" download>Download</a>
        </div>
      </article>`).join('') : '<p class="empty-saved">Saved images will appear here after you use Save to app folder.</p>';
  }

  async function loadSavedImages(){
    if (!savedGrid || !savedCount) return;
    savedCount.textContent = 'Loading saved images...';
    try {
      const response = await fetch('/portraitart/list-images.php', { cache: 'no-store' });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Could not load saved images');
      renderSavedImages(result.images || []);
    } catch (error) {
      savedCount.textContent = `Could not load saved images: ${error.message}`;
    }
  }
  function updateAiLabels(){
    if (aiDenoiseValue) aiDenoiseValue.textContent = `${numberFrom(aiDenoise, 55)}%`;
    if (aiStepsValue) aiStepsValue.textContent = `${numberFrom(aiSteps, 18)}`;
  }

  async function checkLocalAi(){
    if (!aiStatus) return;
    aiStatus.textContent = 'Checking local AI server...';
    aiStatus.className = 'checking';
    try {
      const response = await fetch('/portraitart/ai-status.php', { cache: 'no-store' });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Local AI is not running');
      aiStatus.textContent = 'Ready on 127.0.0.1:7860';
      aiStatus.className = 'ready';
      if (generateAiArt) generateAiArt.disabled = false;
    } catch (error) {
      aiStatus.textContent = 'Not running. Start Stable Diffusion WebUI with --api.';
      aiStatus.className = 'offline';
      if (generateAiArt) generateAiArt.disabled = true;
    }
  }

  function canvasDataUrlForAi(){
    const aiCanvas = document.createElement('canvas');
    aiCanvas.width = 768;
    aiCanvas.height = 768;
    renderArtwork(aiCanvas, false);
    return aiCanvas.toDataURL('image/png');
  }

  async function generateWithLocalAi(){
    if (!image.complete || !image.naturalWidth || !generateAiArt) return;
    generateAiArt.disabled = true;
    setMessage('Sending image to local AI. This can take several minutes on CPU.');
    try {
      const promptBase = aiStylePrompt ? aiStylePrompt.value.trim() : '';
      const response = await fetch('/portraitart/ai-generate.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: canvasDataUrlForAi(),
          prompt: `${selectedStyle}. ${promptBase}`,
          steps: numberFrom(aiSteps, 18),
          denoising_strength: numberFrom(aiDenoise, 55) / 100
        })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Local AI generation failed');
      loadImage(result.image, `${selectedStyle} generated by local AI. You can download or save it now.`);
    } catch (error) {
      setMessage(`Local AI not ready: ${error.message}`);
      await checkLocalAi();
    } finally {
      if (generateAiArt && aiStatus && aiStatus.className === 'ready') generateAiArt.disabled = false;
    }
  }
  function loadImage(src, message){
    image = new Image();
    image.onload = () => { applyEffect(); setMessage(message); };
    image.onerror = () => setMessage('Could not load the local image. Check /portraitart/sample_portrait.jpg.');
    image.src = src;
  }

  tabs.forEach(tab => tab.addEventListener('click', () => setCategory(tab.textContent.trim())));

  const form = document.getElementById('startForm');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      setMessage(`No sign-in needed. ${selectedStyle} is ready locally.`);
      input?.focus();
    });
  }


  function downloadCurrentImage(){
    if (!image.complete || !image.naturalWidth) return;
    const size = getExportSize();
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = size.width;
    exportCanvas.height = size.height;
    setMessage(`Rendering ${size.width} x ${size.height}px print image locally...`);
    setTimeout(() => {
      renderArtwork(exportCanvas, false);
      const link = document.createElement('a');
      const cleanName = selectedStyle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'portraitart';
      link.href = exportCanvas.toDataURL('image/png');
      link.download = `portraitart-${cleanName}-${size.label}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setMessage(`${selectedStyle} downloaded at ${size.width} x ${size.height}px for printing.`);
    }, 30);
  }

  async function saveCurrentImage(){
    if (!image.complete || !image.naturalWidth) {
      setMessage('Image is still loading. Please wait a moment, then click Save again.');
      return;
    }
    if (!saveButton) return;
    const originalText = saveButton.textContent;
    saveButton.disabled = true;
    saveButton.textContent = 'Saving...';
    const size = getExportSize();
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = size.width;
    exportCanvas.height = size.height;
    setMessage(`Rendering ${size.width} x ${size.height}px and saving into the local app folder...`);
    setTimeout(async () => {
      try {
        if (!renderArtwork(exportCanvas, false)) throw new Error('Could not render the image');
        const response = await fetch('/portraitart/save-image.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            image: exportCanvas.toDataURL('image/png'),
            style: selectedStyle,
            size: size.label,
            width: size.width,
            height: size.height
          })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.error || 'Save failed');
        setMessage(`Saved locally: ${result.relativePath}`);
        await loadSavedImages();
        document.getElementById('saved')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (error) {
        setMessage(`Could not save image: ${error.message}`);
      } finally {
        saveButton.disabled = false;
        saveButton.textContent = originalText;
      }
    }, 30);
  }
  if (downloadButton) {
    downloadButton.addEventListener('click', downloadCurrentImage);
  }
  if (saveButton) {
    saveButton.addEventListener('click', saveCurrentImage);
  }

  if (input) {
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => loadImage(reader.result, `${selectedStyle} applied to your uploaded photo locally.`);
      reader.readAsDataURL(file);
    });
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    const matching = styles.find(style => style.effect === button.dataset.effect) || { name: button.textContent.trim(), effect: button.dataset.effect };
    selectedStyle = matching.name;
    setEffect(button.dataset.effect);
    setMessage(`${button.textContent.trim()} effect applied to the preview.`);
  }));

  [aiDenoise, aiSteps].forEach(control => {
    if (!control) return;
    control.addEventListener('input', updateAiLabels);
  });

  if (generateAiArt) {
    generateAiArt.disabled = true;
    generateAiArt.addEventListener('click', generateWithLocalAi);
  }

  updateAiLabels();
  checkLocalAi();
  [effectStrength, brightnessControl, contrastControl, saturationControl].forEach(control => {
    if (!control) return;
    control.addEventListener('input', () => {
      updateAdjustmentLabels();
      applyEffect();
    });
  });

  if (resetAdjustments) {
    resetAdjustments.addEventListener('click', () => {
      if (effectStrength) effectStrength.value = '80';
      if (brightnessControl) brightnessControl.value = '0';
      if (contrastControl) contrastControl.value = '10';
      if (saturationControl) saturationControl.value = '15';
      updateAdjustmentLabels();
      applyEffect();
      setMessage(`${selectedStyle} adjustments reset.`);
    });
  }

  updateAdjustmentLabels();

  if (refreshSaved) {
    refreshSaved.addEventListener('click', loadSavedImages);
  }
  loadSavedImages();

  setCategory('Popular');
  loadImage(sampleSrc, 'Sample photo loaded locally. Click any style to see the effect change.');
})();











