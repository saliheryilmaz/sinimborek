const order = document.querySelector('[data-item]');
if (order) {
  const link = order.querySelector('[data-order]');
  const quantity = document.querySelector('#quantity');
  const variant = document.querySelector('#variant');
  function updateMessage() {
    const lines = ['Merhaba Sinim Börek, ' + order.dataset.item + ' sipariş etmek istiyorum.'];
    if (variant) lines.push('Çeşit: ' + variant.value);
    if (quantity.value.trim()) lines.push('Miktar: ' + quantity.value.trim());
    const price = variant ? variant.selectedOptions[0].dataset.price : order.dataset.price;
    order.querySelector('.product-price').textContent = price || 'Fiyat sorunuz';
    if (price) lines.push('Liste fiyatı: ' + price);
    lines.push(price ? 'Teslimat bilgisi alabilir miyim?' : 'Güncel fiyat ve teslimat bilgisi alabilir miyim?');
    const destination = new URL(link.href);
    destination.searchParams.set('text', lines.join('\n'));
    link.href = destination.href;
  }
  order.addEventListener('input', updateMessage);
  order.addEventListener('change', updateMessage);
  updateMessage();
}
document.addEventListener('click', function (event) {
  const link = event.target.closest('a[data-wa]');
  if (link) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event: 'whatsapp_click', product_name: link.hasAttribute('data-order') ? order.dataset.item : '', page_path: location.pathname});
  }
});
