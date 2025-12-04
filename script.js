document.querySelectorAll('.products-items').forEach(item => {
  const minusBtn = item.querySelector('.minus');
  const plusBtn = item.querySelector('.plus');
  const input = item.querySelector('.quantity');

  plusBtn.addEventListener('click', () => {
    input.value = Number(input.value) + 1;
  });

  minusBtn.addEventListener('click', () => {
    if (Number(input.value) > 1) {
      input.value = Number(input.value) - 1;
    }
  });
});

