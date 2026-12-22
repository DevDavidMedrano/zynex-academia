// ZYNEX Academia — solo interacciones visuales de la demo (sin lógica real).
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  // Aviso "función de demo" para botones sin destino
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = '<i data-lucide="sparkles"></i><span>Demo visual: esta acción se conectará en la siguiente fase.</span>';
  document.body.appendChild(toast);
  if (window.lucide) lucide.createIcons();
  let t;
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-demo]');
    if (!el) return;
    e.preventDefault();
    toast.classList.add('is-on');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('is-on'), 2200);
  });

  // Grupos seleccionables (chips, tabs, planes, métodos de pago)
  document.querySelectorAll('[data-group]').forEach((group) => {
    group.addEventListener('click', (e) => {
      const item = e.target.closest('[data-item]');
      if (!item) return;
      group.querySelectorAll('[data-item]').forEach((i) => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });
});
