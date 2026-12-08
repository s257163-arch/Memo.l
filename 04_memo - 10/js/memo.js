"use strict";
window.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorge();
      delLocalStorage();
      allCleanLocalStorage();
      selectTable();
    }
  },
  false
);
function saveLocalStorge() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      if (key == "" || value == "") {
        let sound = new Audio("../sound/mm1.mp3");
        sound.play();
        Swal.fire({
          title: "L0l app",
          html: "key, Memoはいずれも必須です。",
          type: "error",
          background: "url('../img/hummm _1.jpg') center / 100% no-repeat",
          allowOutsideClick: false,
        });
        return;
      } else {
        let w_msg =
          "LocalStorageに\n[" +
          key +
          " " +
          value +
          "] \nを保存(save)しますか？";
        let sound = new Audio("../sound/mm 2.mp3");
        sound.play();
        Swal.fire({
          title: "Lol app",
          html: w_msg,
          type: "question",
          background: "url('../img/hehe_1.jpg') center / 100% no-repeat",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();
            let w_msg =
              "LocalStorageに" + key + " " + value + "を保存しました。";
            let sound = new Audio("../sound/mm 3.mp3");
            sound.play();
            Swal.fire({
              title: "Lol app",
              html: w_msg,
              type: "success",
              background: "url('../img/big.png') center / 100% no-repeat",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}
function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let sound = new Audio("../sound/mm 2.mp3");
        sound.play();
        Swal.fire({
          title: "L0l app",
          html:
            "LocalStorageから選択されている" +
            w_cnt +
            "件を削除(delete)しますか？",
          type: "question",
          background: "url('../img/hehe_1.jpg') center / 100% no-repeat",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            for (let i = chkbox1.length - 1; i >= 0; i--) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();
            let w_msg =
              "LocalStorageから" +
              key +
              " " +
              value +
              "件を削除(delete)しました。";
            let sound = new Audio("../sound/mm 3.mp3");
            sound.play();
            Swal.fire({
              title: "Lol app",
              html: w_msg,
              type: "success",
              background: "url('../img/big.png') center / 100% no-repeat",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );

  const table1 = document.getElementById("table1");

  table1.addEventListener(
    "click",
    function (e) {
      if (e.target.classList.contains("trash")) {
        let tr = e.target.closest("tr");
        let w_key = tr.cells[1].textContent;
        let value = localStorage.getItem(w_key);
        let sound = new Audio("../sound/mm 2.mp3");
        sound.play();
        Swal.fire({
          title: "Lol app",
          text:
            "LocalStorageから\n[" + w_key + " " + value + "]\nを削除しますか？",
          type: "question",
          background: "url('../img/hehe_1.jpg') center / 100% no-repeat",
          showCancelButton: true,
          confirmButtonText: "OK",
          cancelButtonText: "Cancel",
          allowOutsideClick: false,
        }).then(function (result) {
          if (result.value) {
            localStorage.removeItem(w_key);
            viewStorage();
            let sound = new Audio("../sound/mm 3.mp3");
            sound.play();
            Swal.fire({
              title: "Lol app",
              text: "LocalStorageから削除しました。",
              type: "success",
              background: "url('../img/big.png') center / 100% no-repeat",
              allowOutsideClick: false,
            });
          }
        });
      }
    },
    false
  );
}
function allCleanLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      let w_msg =
        "LocalStorageのデータを全て削除(all clear) します。<br>よろしいでしょうか？";
      let sound = new Audio("../sound/mm 2.mp3");
      sound.play();
      Swal.fire({
        title: "Lol app",
        html: w_msg,
        type: "question",
        background: "url('../img/hehe_1.jpg') center / 100% no-repeat",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          localStorage.clear();
          viewStorage();
          let w_msg = "LocalStorageのデータをすべて削除(all clear) しました。";
          let sound = new Audio("../sound/mm 3.mp3");
          sound.play();
          Swal.fire({
            title: "Lol app",
            html: w_msg,
            type: "success",
            background: "url('../img/big.png') center / 100% no-repeat",
            allowOutsideClick: false,
          });

          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}

function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}
function selectCheckBox(mode) {
  // let w_sel = "0";
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
        // w_sel = "1";
        // return w_sel;
      }
      w_cnt++;
    }
  }
  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;
  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      let sound = new Audio("../sound/mm1.mp3");
      sound.play();
      Swal.fire({
        title: "Lol app",
        html: "1つ選択　(select) してください。",
        type: "error",
        background: "url('../img/hummm _1.jpg') center / 100% no-repeat",
        allowOutsideClick: false,
      });
    }
  }
  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      let sound = new Audio("../sound/mm1.mp3");
      sound.play();
      Swal.fire({
        title: "Lol app",
        html: "1つ以上選択　(select) してください。",
        type: "error",
        background: "url('../img/hummm _1.jpg') center / 100% no-repeat",
        allowOutsideClick: false,
      });
    }
  }
  return 0;
}
function viewStorage() {
  const list = document.getElementById("list");
  while (list.rows[0]) list.deleteRow(0);

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    td1.innerHTML = "<input name ='chkbox1' type ='checkbox'>";
    td2.textContent = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = '<image src="img/img/trash_icon.png"class="trash">';
  }
  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });
  $("#table1").trigger("update");
}
