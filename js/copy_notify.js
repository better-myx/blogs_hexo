
 // source/js/copy_notify.js
(() => {
  function bindOnce() {
    if (window.__copyNotifyBound) return;
    window.__copyNotifyBound = true;

    document.addEventListener("copy", () => {

      if (typeof Snackbar !== 'undefined' &&
          typeof Snackbar.show === 'function') {

        // 读取当前主题色
        const themeColor = getComputedStyle(document.documentElement)
          .getPropertyValue('--theme-color')
          .trim();

        Snackbar.show({
          text: '耶嘿！复制成功🍬',
          duration: 2500,
          showAction: false,
          pos: 'top-left',
          customClass: 'copy-success-toast',
          backgroundColor: themeColor || 'rgb(57, 197, 187)',
          textColor: '#ffffff'
        });

      } else if (window.btf &&
                 typeof window.btf.snackbarShow === 'function') {

        window.btf.snackbarShow('耶嘿！复制成功🍬', 2500);
      }

    });
  }

  document.addEventListener("DOMContentLoaded", bindOnce);
  document.addEventListener("pjax:complete", bindOnce);
})();
