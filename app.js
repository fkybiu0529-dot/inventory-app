alert("JS 読み込まれた！");

let inventory = [];

// 🔹 起動時にローカルストレージから読み込む
if (localStorage.getItem("inventory")) {
  inventory = JSON.parse(localStorage.getItem("inventory"));
}

// 🔹 ローカルストレージへ保存する関数
function saveData() {
  localStorage.setItem("inventory", JSON.stringify(inventory));
}

// 通常表示
function render() {
  const list = document.getElementById("inventory-list");
  list.innerHTML = "";

  inventory.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>数量: ${item.quantity}</p>
      <button class="edit-btn" data-index="${index}">編集</button>
      <button class="delete-btn" data-index="${index}">削除</button>
    `;
    list.appendChild(card);
  });
}

// 🔥 商品追加（1・１も確実に表示される版）
document.getElementById("add-btn").addEventListener("click", () => {
  const name = prompt("商品名を入力");
  if (name === null || name.trim() === "") {
    alert("商品名を入力してください");
    return;
  }

  const quantityInput = prompt("数量を入力（数字）");
  if (quantityInput === null || quantityInput.trim() === "") {
    alert("数量を入力してください");
    return;
  }

  // 🔥 半角・全角どちらの「1」も数字に変換できる
  const quantity = Number(quantityInput.replace("１", "1"));

  if (isNaN(quantity) || quantity < 0) {
    alert("数量は0以上の数字で入力してください");
    return;
  }

  // 🔥 検索バーをリセット（これが最重要）
  document.getElementById("search").value = "";

  inventory.push({ name: name.trim(), quantity });
  saveData();
  render();
});

// 編集・削除ボタンの処理
document.addEventListener("click", (e) => {
  const index = e.target.dataset.index;

  if (e.target.classList.contains("edit-btn")) {
    const newName = prompt("新しい商品名を入力", inventory[index].name);
    const newQuantityInput = prompt("新しい数量を入力", inventory[index].quantity);

    if (newName === null || newName.trim() === "") return;
    if (newQuantityInput === null || newQuantityInput.trim() === "") return;

    const newQuantity = Number(newQuantityInput.replace("１", "1"));
    if (isNaN(newQuantity) || newQuantity < 0) {
      alert("数量は0以上の数字で入力してください");
      return;
    }

    document.getElementById("search").value = "";

    inventory[index].name = newName.trim();
    inventory[index].quantity = newQuantity;
    saveData();
    render();
  }

  if (e.target.classList.contains("delete-btn")) {
    const ok = confirm("本当に削除しますか？");
    if (ok) {
      document.getElementById("search").value = "";
      inventory.splice(index, 1);
      saveData();
      render();
    }
  }
});

// 🔍 検索機能
document.getElementById("search").addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();

  if (keyword === "") {
    render();
    return;
  }

  const filtered = inventory.filter(item =>
    item.name.toLowerCase().includes(keyword)
  );

  renderFiltered(filtered);
});

// 検索結果表示
function renderFiltered(listData) {
  const list = document.getElementById("inventory-list");
  list.innerHTML = "";

  listData.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>数量: ${item.quantity}</p>
      <button class="edit-btn" data-index="${index}">編集</button>
      <button class="delete-btn" data-index="${index}">削除</button>
    `;
    list.appendChild(card);
  });
}

// 初期表示
render();
