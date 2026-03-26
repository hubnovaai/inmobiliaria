'use strict';

// ─── RADIO CARDS ──────────────────────────────────────────────────────────────
document.querySelectorAll('.radio-group').forEach(group => {
  group.querySelectorAll('.radio-card').forEach(card => {
    const input = card.querySelector('input[type=radio]');
    if (!input) return;

    card.addEventListener('click', () => {
      group.querySelectorAll('.radio-card').forEach(c => c.classList.remove('radio-card--active'));
      card.classList.add('radio-card--active');
      input.checked = true;
    });
  });
});

// ─── AMENITY CHECKBOXES ───────────────────────────────────────────────────────
document.querySelectorAll('.amenity-check').forEach(item => {
  const cb = item.querySelector('input[type=checkbox]');
  if (!cb) return;

  item.addEventListener('click', () => {
    cb.checked = !cb.checked;
    item.classList.toggle('amenity-check--active', cb.checked);
  });
});

// ─── COUNTER INPUTS ───────────────────────────────────────────────────────────
document.querySelectorAll('.counter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const input    = document.getElementById(targetId);
    if (!input) return;

    let val = parseInt(input.value, 10) || 0;
    const min = parseInt(input.min, 10) ?? 0;
    const max = parseInt(input.max, 10) ?? 999;

    if (btn.dataset.action === 'inc') val = Math.min(val + 1, max);
    if (btn.dataset.action === 'dec') val = Math.max(val - 1, min);

    input.value = val;
  });
});

// ─── PRECIO FORMATEADO ─────────────────────────────────────────────────────────
const precioInput   = document.getElementById('precio');
const precioDisplay = document.getElementById('precio_display');

if (precioInput && precioDisplay) {
  const formatMXN = v => v ? `$${Number(v).toLocaleString('es-MX')} MXN` : '';
  precioDisplay.value = formatMXN(precioInput.value);
  precioInput.addEventListener('input', () => {
    precioDisplay.value = formatMXN(precioInput.value);
  });
}

// ─── FILE DROP & PREVIEW ──────────────────────────────────────────────────────
function initFileDrop(inputId, previewId) {
  const input   = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (!input || !preview) return;

  const wrap = input.closest('.file-drop');

  input.addEventListener('change', () => showPreviews(input.files));

  wrap.addEventListener('dragover',  e => { e.preventDefault(); wrap.classList.add('dragover'); });
  wrap.addEventListener('dragleave', () => wrap.classList.remove('dragover'));
  wrap.addEventListener('drop', e => {
    e.preventDefault();
    wrap.classList.remove('dragover');
    input.files = e.dataTransfer.files;
    showPreviews(e.dataTransfer.files);
  });

  function showPreviews(files) {
    if (!files || files.length === 0) return;
    preview.innerHTML = '';

    if (files.length === 1) {
      // Portada: muestra imagen grande
      const img = document.createElement('img');
      img.style.cssText = 'max-width:100%;max-height:200px;border-radius:8px;object-fit:cover;';
      img.src = URL.createObjectURL(files[0]);
      preview.appendChild(img);
      const name = document.createElement('span');
      name.style.cssText = 'font-size:.85rem;color:#64748B;margin-top:.4rem;';
      name.textContent = `✅ ${files[0].name} (${(files[0].size / 1024 / 1024).toFixed(1)} MB)`;
      preview.appendChild(name);
    } else {
      // Múltiples: grilla de thumbs
      const grid = document.createElement('div');
      grid.style.cssText = 'display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;';
      Array.from(files).forEach(f => {
        const img = document.createElement('img');
        img.style.cssText = 'width:80px;height:60px;object-fit:cover;border-radius:6px;';
        img.src = URL.createObjectURL(f);
        grid.appendChild(img);
      });
      preview.appendChild(grid);
      const count = document.createElement('span');
      count.style.cssText = 'font-size:.85rem;color:#64748B;margin-top:.4rem;';
      count.textContent = `✅ ${files.length} imágenes seleccionadas`;
      preview.appendChild(count);
    }
  }
}

initFileDrop('imagen_portada', 'portadaPreview');
initFileDrop('imagenes_extra', 'extraPreview');

// ─── SUBMIT: spinner ──────────────────────────────────────────────────────────
const form      = document.getElementById('propertyForm');
const submitBtn = document.getElementById('submitBtn');

if (form && submitBtn) {
  form.addEventListener('submit', () => {
    const btnText    = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    submitBtn.disabled = true;
    if (btnText)    btnText.hidden    = true;
    if (btnLoading) btnLoading.hidden = false;
  });
}

// ─── COPY BUTTONS ─────────────────────────────────────────────────────────────
document.querySelectorAll('.btn-copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    const targetId = btn.dataset.copy;
    const el = document.getElementById(targetId);
    if (!el) return;

    try {
      await navigator.clipboard.writeText(el.textContent.trim());
      btn.textContent = '✅ Copiado';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = '📋';
        btn.classList.remove('copied');
      }, 2000);
    } catch {
      btn.textContent = '❌';
      setTimeout(() => { btn.textContent = '📋'; }, 1500);
    }
  });
});
