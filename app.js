    // 数を保存する変数
    let count = 0;

    // HTMLの要素を取得
    const countDisplay = document.getElementById('count');
    const buttonUp = document.getElementById('btnUp');
    const buttonDown = document.getElementById('btnDown');
    const buttonClear = document.getElementById('btnClear');

    // ボタンがクリックされた時の動作
    buttonUp.addEventListener('click', function() {
      if (count >= 0) {
        count++;
        countDisplay.textContent = count;
      }
    });
    buttonDown.addEventListener('click', function() {
      if (count > 0) {
        count--;
        countDisplay.textContent = count;
      }
    });
    buttonClear.addEventListener('click', function() {
      count = 0;
      countDisplay.textContent = count;
    });

