
/**
 * Butterfly 文章封面自动容错
 * 主接口：4K 风景壁纸
 * 备用接口：随机风景壁纸
 */
(function () {
    const primaryAPI = 'https://api.timelessq.com/bing/random';
    const backupAPI = 'https://acg.suyanw.cn/scenery/random.php';

    document.addEventListener('error', function (event) {
        const img = event.target;

        if (!(img instanceof HTMLImageElement)) {
            return;
        }

        const src = img.getAttribute('src') || '';

        // 主接口加载失败，自动切换备用接口
        if (src.startsWith(primaryAPI) && !img.dataset.coverFallback) {
            img.dataset.coverFallback = 'true';
            img.src = backupAPI;
        }
    }, true);
})();
