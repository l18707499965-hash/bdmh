import { BAIDU_TONGJI_ID } from '@/lib/site';

/**
 * 百度统计（hm.js）
 * 以原生 script 标签随 SSR HTML 直出，浏览器解析即执行，
 * 不依赖客户端 hydration，保证首屏 PV 一定被统计到。
 */
export function BaiduTongji() {
  return (
    <script
      id="baidu-tongji"
      async
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: `var _hmt = _hmt || [];
(function () {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?${BAIDU_TONGJI_ID}";
  hm.async = 1;
  var s = document.getElementsByTagName("script")[0];
  s.parentNode.insertBefore(hm, s);
})();`,
      }}
    />
  );
}
