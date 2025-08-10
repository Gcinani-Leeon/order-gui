let qty = 1;

function increaseQty() {
  qty++;
  document.getElementById("qty").innerText = qty;
}

function decreaseQty() {
  if (qty > 1) qty--;
  document.getElementById("qty").innerText = qty;
}

function removeItem(element) {
  element.parentElement.remove();
}
