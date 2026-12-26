// Display only. The Novinzo drawer owns stock, selection, checkout and cart events.
(() => {
  const panel = document.querySelector('.purchase-panel[data-product-actions]');
  const output = panel?.querySelector('.buy-price');
  if (!output) return;

  function updatePrice() {
    const row = panel.querySelector('.variant-row input:checked')?.closest('.variant-row');
    const price = row?.querySelector('.variant-amount')?.textContent.trim();
    const text = price ? '· ' + price : '';
    if (text !== output.textContent) output.textContent = text;
  }

  panel.addEventListener('change', updatePrice);
  window.addEventListener('pageshow', updatePrice);
  // A stock refresh may select a different row without a user change event.
  const stock = new MutationObserver(updatePrice);
  stock.observe(panel, {
    subtree: true, attributes: true, attributeFilter: ['data-availability', 'checked', 'disabled']
  });
  updatePrice();
})();
