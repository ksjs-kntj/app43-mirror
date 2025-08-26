/*---- DOM参照 ---------------------------*/
const sourceInputEl = document.getElementById('sourceInput');
const mirrorBtnEl = document.getElementById('mirrorBtn');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');


/*---- クリックイベント ---------------------------*/
mirrorBtnEl.addEventListener('click', () => {
  const textInputValue = sourceInputEl.value;
  
  if (textInputValue === "") {
    statusEl.textContent = "⚠️ エラー: 入力が空です";
    resultEl.textContent = "";
  } else {
    statusEl.textContent = "👌 OK";
    resultEl.textContent = textInputValue;
  };
});

/*
[DOM要素]HTML要素そのもの（document.getElementById で取得）
sourceInputEl => 入力ボックス
mirrorBtnEl => ミラーボタン
statusEl => ステータスメッセージ
resultEl => 結果

[処理の途中でだけ使う定数]
textInputValue => 取得した文字列
*/
