/* توليد صورة نتيجة قابلة للمشاركة (Canvas) */
(function () {
  'use strict';
  const W = 1080, H = 1080;

  function wrapText(ctx, text, maxW) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let cur = '';
    words.forEach(w => {
      const t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }


  // R88: QR على الكارت — بيولّد في المتصفح من غير أي سيرفر أو مكتبة خارجية وقت التشغيل
  function drawQR(ctx, text, x, y, size) {
    try {
      if (!window.qrcode || !text) return;
      const qr = window.qrcode(0, 'M');
      qr.addData(text); qr.make();
      const n = qr.getModuleCount(), pad = 4, cell = size / (n + pad * 2);
      ctx.save();
      ctx.fillStyle = '#f7f1e6';
      roundRect(ctx, x, y, size, size, 16); ctx.fill();
      ctx.fillStyle = '#120a0c';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect(x + (c + pad) * cell, y + (r + pad) * cell, Math.ceil(cell), Math.ceil(cell));
      }
      ctx.restore();
    } catch (e) {}
  }

  /* R131: qr.js (12KB مضغوط) بيتحمّل وقت الحاجة بس — مش على كل زائر */
  let qrPromise = null;
  function ensureQR() {
    if (window.qrcode) return Promise.resolve();
    if (qrPromise) return qrPromise;
    qrPromise = new Promise(function (resolve) {
      const s = document.createElement('script');
      s.src = 'qr.js'; s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { qrPromise = null; resolve(); };
      document.head.appendChild(s);
      setTimeout(resolve, 3000); /* ما نعلّقش الكارت لو الشبكة بطيئة */
    });
    return qrPromise;
  }

  async function buildCard(data, format) {
    await ensureQR();
    if (format === 'story') return buildStory(data);
    return buildSquare(data);
  }

  async function buildSquare(data) {
    // ننضّف العنوان: «النهاية الحقيقية: …» أو «نهاية: …» مش محتاجينها في الصورة
    data = Object.assign({}, data, {
      endingTitle: String(data.endingTitle || '').replace(/^(?:النهاية الحقيقية|نهاية)\s*[:：]\s*/, '')
    });
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';

    // خلفية متدرجة
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#331a20'); g.addColorStop(0.5, '#180c0f'); g.addColorStop(1, '#0a0506');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // هالة ذهبية
    const rg = ctx.createRadialGradient(W / 2, 330, 30, W / 2, 330, 640);
    rg.addColorStop(0, 'rgba(232,179,75,.22)'); rg.addColorStop(1, 'rgba(232,179,75,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    // إطار
    ctx.strokeStyle = 'rgba(232,179,75,.32)'; ctx.lineWidth = 4;
    roundRect(ctx, 40, 40, W - 80, H - 80, 34); ctx.stroke();

    drawQR(ctx, 'https://' + data.url, 68, 68, 150);

    // رأس الصفحة
    ctx.fillStyle = 'rgba(232,179,75,.9)';
    ctx.font = '600 34px Cairo, system-ui, sans-serif';
    ctx.fillText('اختار مغامرتك', W / 2, 130);

    // اسم القصة
    ctx.fillStyle = 'rgba(245,234,214,.72)';
    ctx.font = '600 40px Cairo, system-ui, sans-serif';
    ctx.fillText(data.storyTitle, W / 2, 200);

    // نوع النهاية
    ctx.fillStyle = data.type === 'win' ? '#59c98a' : data.type === 'death' ? '#e05555' : '#c8b598';
    ctx.font = '700 30px Cairo, system-ui, sans-serif';
    ctx.fillText(data.typeLabel, W / 2, 268);

    // عنوان النهاية
    ctx.fillStyle = '#f0d79a';
    ctx.font = '900 68px Cairo, system-ui, sans-serif';
    const titleLines = wrapText(ctx, data.endingTitle, W - 220).slice(0, 2);
    let ty = 350;
    titleLines.forEach(l => { ctx.fillText(l, W / 2, ty); ty += 84; });

    // R86: رقم النهاية من إجمالي نهايات القصة + رقم المحاولة (أرقام لاتينية، مقاس مقروء)
    const metaBits = [];
    if (data.endingIndex && data.total) metaBits.push('النهاية ' + data.endingIndex + ' من ' + data.total);
    if (data.attempts) metaBits.push('المحاولة ' + data.attempts);
    if (metaBits.length) {
      ctx.fillStyle = 'rgba(245,234,214,.82)';
      ctx.font = '700 40px Cairo, system-ui, sans-serif';
      ctx.fillText(metaBits.join(' · '), W / 2, ty + 42);
    }

    // فاصل
    ctx.strokeStyle = 'rgba(232,179,75,.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(W / 2 - 90, ty + 64); ctx.lineTo(W / 2 + 90, ty + 64); ctx.stroke();

    // مؤشرات
    /* R129: أي رقم صفر بيتشال من الكارت — الكارت بيوري الإنجاز مش النقص */
    const stats = (data.stats || []).filter(function (x) { return Number(x && x.value) > 0; }).slice(0, 4);

    /* R130: الكتلة الوسطى (النقاط + المؤشرات) بتتوزّع على المساحة كلها،
       فلو المؤشرات اتشالت مايفضلش فراغ ميت تحت النقاط */
    const blockTop = ty + 96, blockBottom = H - 214;
    const groupH = stats.length ? 292 : 190;
    const startY = blockTop + Math.max(0, (blockBottom - blockTop - groupH) / 2);

    ctx.fillStyle = 'rgba(245,234,214,.6)';
    ctx.font = '600 30px Cairo, system-ui, sans-serif';
    ctx.fillText('نقاط المغامرة', W / 2, startY + 40);
    ctx.fillStyle = '#e8b34b';
    ctx.font = (stats.length ? '900 112px ' : '900 132px ') + 'Cairo, system-ui, sans-serif';
    ctx.fillText(String(data.score), W / 2, startY + (stats.length ? 168 : 186));

    if (stats.length) {
      const cw = 196, gap = 18, total = stats.length * cw + (stats.length - 1) * gap;
      let x = (W - total) / 2;
      const y = startY + 196;
      stats.forEach(s => {
        ctx.fillStyle = 'rgba(232,179,75,.08)';
        roundRect(ctx, x, y, cw, 96, 18); ctx.fill();
        ctx.strokeStyle = 'rgba(232,179,75,.28)'; ctx.lineWidth = 2;
        roundRect(ctx, x, y, cw, 96, 18); ctx.stroke();
        ctx.fillStyle = 'rgba(245,234,214,.66)';
        ctx.font = '600 24px Cairo, system-ui, sans-serif';
        ctx.fillText(s.name, x + cw / 2, y + 38);
        ctx.fillStyle = '#f5ead6';
        ctx.font = '900 34px Cairo, system-ui, sans-serif';
        ctx.fillText(String(s.value), x + cw / 2, y + 78);
        x += cw + gap;
      });
    }

    // التقدّم في النهايات
    ctx.fillStyle = 'rgba(245,234,214,.55)';
    ctx.font = '600 28px Cairo, system-ui, sans-serif';
    ctx.fillText('اكتشفت ' + data.found + ' من ' + data.total + (data.total >= 11 ? ' نهاية' : ' نهايات'), W / 2, H - 176);

    // رابط اللعب
    ctx.fillStyle = '#f0d79a';
    ctx.font = '700 27px Cairo, system-ui, sans-serif';
    ctx.fillText('\u2066' + data.url + '\u2069', W / 2, H - 112);
    ctx.fillStyle = '#f5ead6';
    ctx.font = '700 27px Cairo, system-ui, sans-serif';
    ctx.fillText('اختار مغامرتك — العب على الموقع', W / 2, H - 62);

    return new Promise(resolve => c.toBlob(resolve, 'image/jpeg', 0.93));
  }


  /* نسخة 9:16 جاهزة للستوري والتيك توك */
  async function buildStory(data) {
    data = Object.assign({}, data, {
      endingTitle: String(data.endingTitle || '').replace(/^(?:النهاية الحقيقية|نهاية)\s*[:：]\s*/, '')
    });
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    const W = 1080, H = 1920;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';

    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#331a20'); g.addColorStop(0.45, '#180c0f'); g.addColorStop(1, '#0a0506');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    const rg = ctx.createRadialGradient(W / 2, 620, 60, W / 2, 620, 900);
    rg.addColorStop(0, 'rgba(232,179,75,.22)'); rg.addColorStop(1, 'rgba(232,179,75,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(232,179,75,.3)'; ctx.lineWidth = 5;
    roundRect(ctx, 44, 44, W - 88, H - 88, 40); ctx.stroke();

    drawQR(ctx, 'https://' + data.url, 76, 76, 170);

    ctx.fillStyle = 'rgba(232,179,75,.92)';
    ctx.font = '600 40px Cairo, system-ui, sans-serif';
    ctx.fillText('اختار مغامرتك', W / 2, 190);

    ctx.fillStyle = 'rgba(245,234,214,.7)';
    ctx.font = '600 46px Cairo, system-ui, sans-serif';
    ctx.fillText(data.storyTitle, W / 2, 286);

    ctx.fillStyle = data.type === 'win' ? '#59c98a' : data.type === 'death' ? '#e05555' : '#c8b598';
    ctx.font = '700 36px Cairo, system-ui, sans-serif';
    ctx.fillText(data.typeLabel, W / 2, 372);

    ctx.fillStyle = '#f0d79a';
    ctx.font = '900 92px Cairo, system-ui, sans-serif';
    const titleLines = wrapText(ctx, data.endingTitle, W - 200).slice(0, 4);
    let ty = 500;
    titleLines.forEach(l => { ctx.fillText(l, W / 2, ty); ty += 112; });

    // R88: نفس سطر الأرقام اللي في الكارت المربع — النهاية N من M والمحاولة
    const metaBits = [];
    if (data.endingIndex && data.total) metaBits.push('النهاية ' + data.endingIndex + ' من ' + data.total);
    if (data.attempts) metaBits.push('المحاولة ' + data.attempts);
    if (metaBits.length) {
      ctx.fillStyle = 'rgba(245,234,214,.82)';
      ctx.font = '700 46px Cairo, system-ui, sans-serif';
      ctx.fillText(metaBits.join(' · '), W / 2, ty + 56);
    }

    ctx.strokeStyle = 'rgba(232,179,75,.35)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(W / 2 - 110, ty + 92); ctx.lineTo(W / 2 + 110, ty + 92); ctx.stroke();

    ctx.fillStyle = 'rgba(245,234,214,.62)';
    ctx.font = '600 36px Cairo, system-ui, sans-serif';
    ctx.fillText('نقاط المغامرة', W / 2, ty + 172);
    ctx.fillStyle = '#e8b34b';
    ctx.font = '900 160px Cairo, system-ui, sans-serif';
    ctx.fillText(String(data.score), W / 2, ty + 330);

    /* R129: أي رقم صفر بيتشال من الكارت — الكارت بيوري الإنجاز مش النقص */
    const stats = (data.stats || []).filter(function (x) { return Number(x && x.value) > 0; }).slice(0, 4);
    if (stats.length) {
      const cw = 226, gap = 20, total = stats.length * cw + (stats.length - 1) * gap;
      let x = (W - total) / 2;
      const y = ty + 390;
      stats.forEach(st => {
        ctx.fillStyle = 'rgba(232,179,75,.08)';
        roundRect(ctx, x, y, cw, 120, 22); ctx.fill();
        ctx.strokeStyle = 'rgba(232,179,75,.28)'; ctx.lineWidth = 2;
        roundRect(ctx, x, y, cw, 120, 22); ctx.stroke();
        ctx.fillStyle = 'rgba(245,234,214,.66)';
        ctx.font = '600 28px Cairo, system-ui, sans-serif';
        ctx.fillText(st.name, x + cw / 2, y + 46);
        ctx.fillStyle = '#f5ead6';
        ctx.font = '900 42px Cairo, system-ui, sans-serif';
        ctx.fillText(String(st.value), x + cw / 2, y + 98);
        x += cw + gap;
      });
    }

    const quote = wrapText(ctx, data.endingText || '', W - 220).slice(0, 4);
    if (quote.length) {
      ctx.fillStyle = 'rgba(245,234,214,.62)';
      ctx.font = '400 38px Cairo, system-ui, sans-serif';
      let qy = ty + 620;
      quote.forEach(l => { ctx.fillText(l, W / 2, qy); qy += 58; });
    }

    ctx.fillStyle = 'rgba(245,234,214,.58)';
    ctx.font = '600 34px Cairo, system-ui, sans-serif';
    ctx.fillText('اكتشفت ' + data.found + ' من ' + data.total + (data.total >= 3 ? ' نهايات' : ' نهاية'), W / 2, H - 420);

    ctx.fillStyle = 'rgba(232,179,75,.92)';
    roundRect(ctx, W / 2 - 250, H - 350, 500, 108, 54); ctx.fill();
    ctx.fillStyle = '#1a0f12';
    ctx.font = '900 42px Cairo, system-ui, sans-serif';
    ctx.fillText('العبها أنت كمان', W / 2, H - 278);

    ctx.fillStyle = '#f0d79a';
    ctx.font = '700 33px Cairo, system-ui, sans-serif';
    ctx.fillText('\u2066' + data.url + '\u2069', W / 2, H - 180);
    ctx.fillStyle = '#f5ead6';
    ctx.font = '700 32px Cairo, system-ui, sans-serif';
    ctx.fillText('اختار مغامرتك — العب على الموقع', W / 2, H - 116);

    return new Promise(resolve => c.toBlob(resolve, 'image/jpeg', 0.93));
  }

  function fileName(data, format) {
    return 'natija-' + (data.storyId || 'story') + '-' + data.score + (format === 'story' ? '-story' : '') + '.jpg';
  }

  async function shareOrDownload(data, format) {
    const blob = await buildCard(data, format);
    if (!blob) throw new Error('no-blob');
    const file = new File([blob], fileName(data, format), { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: data.shareText || '' }); return 'shared'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancelled'; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName(data, format);
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return 'downloaded';
  }

  window.IMAShare = { buildCard, shareOrDownload };
})();
