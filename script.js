// 全画面ボタンを押したらiframeを全画面にする
const fullscreenBtn = document.getElementById("fullscreenBtn");
const iframe = document.getElementById("figmaFrame");

fullscreenBtn.addEventListener("click", () => {
  if (iframe.requestFullscreen) {
    iframe.requestFullscreen();
  } else if (iframe.webkitRequestFullscreen) { // Safari
    iframe.webkitRequestFullscreen();
  } else if (iframe.msRequestFullscreen) { // IE/Edge
    iframe.msRequestFullscreen();
  }
});
