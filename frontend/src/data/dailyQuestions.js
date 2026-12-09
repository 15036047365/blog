// 「每日一题」题库。
// 只放前端相关的硬知识，答案和解析都要经得起推敲。
// link 可选，指向站内相关文章，答完题顺手把读者送回正文。
//
// 加题直接往数组末尾追加即可；日期种子会自动把新题纳入轮换。

export const questions = [
  {
    id: 1,
    topic: 'JavaScript',
    q: "typeof null 的结果是什么？",
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    answer: 2,
    explain: '这是 JS 早期实现留下的历史 bug：null 的类型标签与对象相同。判断 null 请用 value === null。'
  },
  {
    id: 2,
    topic: 'JavaScript',
    q: '表达式 [] + {} 的结果是什么？',
    options: ["'[object Object]'", "'[]'", "''", "'undefined'"],
    answer: 0,
    explain: '数组先转成空字符串，对象转成 "[object Object]"，加号在这里做的是字符串拼接。'
  },
  {
    id: 3,
    topic: 'JavaScript',
    q: '0.1 + 0.2 === 0.3 的结果是？',
    options: ['true', 'false', '取决于浏览器', '严格模式下为 true'],
    answer: 1,
    explain: 'IEEE 754 双精度浮点数无法精确表示 0.1 和 0.2，相加得到 0.30000000000000004。比较时可用 Number.EPSILON。'
  },
  {
    id: 4,
    topic: 'JavaScript',
    q: 'NaN === NaN 的结果是？',
    options: ['true', 'false', 'NaN 等于自身', '取决于 NaN 的来源'],
    answer: 1,
    explain: 'NaN 与任何值都不相等，包括它自己。判断请用 Number.isNaN()。'
  },
  {
    id: 5,
    topic: 'JavaScript',
    q: 'for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)) 会输出什么？',
    options: ['0 1 2', '3 3 3', '0 0 0', '报错'],
    answer: 1,
    explain: 'var 只有函数作用域，三个回调共享同一个 i；定时器执行时循环早已结束，i 是 3。换成 let 才会得到 0 1 2。'
  },
  {
    id: 6,
    topic: 'JavaScript',
    q: '先 console.log(a) 再 let a = 1，会发生什么？',
    options: ['输出 undefined', '输出 1', '抛出 ReferenceError', '抛出 SyntaxError'],
    answer: 2,
    explain: 'let 声明的变量在声明前处于暂时性死区（TDZ），访问会抛 ReferenceError；var 才是 undefined。'
  },
  {
    id: 7,
    topic: 'JavaScript',
    q: '箭头函数里的 this 指向什么？',
    options: ['调用时的 this', '定义时外层作用域的 this', '始终是 window', '始终是 undefined'],
    answer: 1,
    explain: '箭头函数没有自己的 this，它捕获定义时外层作用域的 this，call / apply / bind 也改不了。'
  },
  {
    id: 8,
    topic: 'JavaScript',
    q: '下面哪个方法会修改原数组？',
    options: ['map', 'filter', 'slice', 'splice'],
    answer: 3,
    explain: 'splice 直接在原数组上增删元素；map、filter、slice 都返回新数组。'
  },
  {
    id: 9,
    topic: 'JavaScript',
    q: 'Object.freeze(obj) 的冻结深度是？',
    options: ['递归冻结所有嵌套对象', '只冻结第一层属性', '冻结后仍可新增属性', '冻结失败会抛错'],
    answer: 1,
    explain: 'freeze 是浅冻结：嵌套对象仍可修改。需要深冻结得递归处理，或改用不可变数据结构。'
  },
  {
    id: 10,
    topic: 'JavaScript',
    q: 'structuredClone 遇到函数属性会怎样？',
    options: ['正常克隆', '克隆成 null', '抛出 DataCloneError', '克隆成字符串'],
    answer: 2,
    explain: '结构化克隆算法不支持函数、DOM 节点等，遇到会抛 DataCloneError。它支持 Map、Set、Date 和循环引用。'
  },
  {
    id: 11,
    topic: 'JavaScript',
    q: '[10, 9, 1].sort() 的结果是？',
    options: ['[1, 9, 10]', '[10, 9, 1]', '[1, 10, 9]', '[10, 1, 9]'],
    answer: 2,
    explain: 'sort 默认把所有元素转成字符串再按字典序比较，所以 "1" < "10" < "9"。数字排序要传 (a, b) => a - b。'
  },
  {
    id: 12,
    topic: 'JavaScript',
    q: 'JSON.stringify({ a: undefined, b: () => {} }) 返回什么？',
    options: ["'{}'", "'{\"a\":null}'", "'{\"a\":undefined}'", '抛出异常'],
    answer: 0,
    explain: '值为 undefined、函数或 Symbol 的属性会被直接忽略；如果是数组里的这类值，则变成 null。'
  },
  {
    id: 13,
    topic: 'JavaScript',
    q: '闭包最典型的用途是什么？',
    options: ['减少内存占用', '让内部函数访问并保留外部作用域的变量', '自动绑定 this', '替代 Promise'],
    answer: 1,
    explain: '闭包让函数记住并访问定义时的词法作用域，常用来做私有状态、函数工厂和缓存。'
  },
  {
    id: 14,
    topic: 'JavaScript',
    q: 'const fn = obj.method; fn() 调用后，this 指向哪里？',
    options: ['仍然指向 obj', 'window（非严格模式）或 undefined（严格模式）', '始终是 undefined', '抛出错误'],
    answer: 1,
    explain: 'this 由调用方式决定。赋值后变成了普通函数调用，丢失了 obj 这个接收者。可以改用 fn.call(obj) 或箭头函数绑定。'
  },
  {
    id: 15,
    topic: 'JavaScript',
    q: '?? 和 || 的区别是什么？',
    options: ['完全相同', '?? 只在左侧为 null / undefined 时取右值', '?? 会把 0 当作空值', '|| 只在 null 时取右值'],
    answer: 1,
    explain: '|| 对所有假值（0、空串、false）都取右值；?? 只认 null 和 undefined，适合处理默认值。'
  },
  {
    id: 16,
    topic: '事件循环',
    q: '依次执行 setTimeout(() => log("A"))、Promise.resolve().then(() => log("B"))、log("C")，输出顺序是？',
    options: ['A、B、C', 'C、B、A', 'C、A、B', 'B、C、A'],
    answer: 1,
    explain: '同步代码 C 先执行，然后清空微任务队列输出 B，最后才是宏任务 A。'
  },
  {
    id: 17,
    topic: 'Promise',
    q: 'Promise.all 在其中一个 Promise 拒绝时表现如何？',
    options: ['等待全部完成，忽略失败', '立即拒绝，其余 Promise 仍在后台执行', '把失败转成 fulfilled', '只有全部失败才拒绝'],
    answer: 1,
    explain: 'Promise.all 是快速失败：第一个 reject 就让它 reject，其他 Promise 不会被取消。'
  },
  {
    id: 18,
    topic: 'Promise',
    q: 'Promise.allSettled 返回什么？',
    options: ['只返回成功的结果', '返回所有结果及其状态', '遇到失败立即抛错', '返回第一个完成的结果'],
    answer: 1,
    explain: '每个结果形如 { status: "fulfilled", value } 或 { status: "rejected", reason }，适合「都跑完再汇总」的场景。'
  },
  {
    id: 19,
    topic: 'Promise',
    q: 'async 函数的返回值是什么？',
    options: ['返回值本身', '总是返回一个 Promise', '总是 undefined', '返回 Generator'],
    answer: 1,
    explain: 'async 函数会把返回值包成 Promise；抛出的异常会变成 rejected 的 Promise。'
  },
  {
    id: 20,
    topic: 'Promise',
    q: 'await 1 之后，后续代码会怎样继续执行？',
    options: ['同步继续，不暂停', '包装成微任务，在当前同步代码之后继续', '报错', '阻塞整个线程'],
    answer: 1,
    explain: 'await 对非 Promise 也会用 Promise.resolve 包装，后续代码进入微任务队列，不会同步执行。'
  },
  {
    id: 21,
    topic: '浏览器',
    q: '事件委托能生效，依赖的是事件的什么机制？',
    options: ['捕获阶段不会触发', '事件冒泡', '只能委托 click', '必须使用 once'],
    answer: 1,
    explain: '事件从目标元素向上冒泡到父元素，所以在父元素上挂一个监听就能处理所有子元素。'
  },
  {
    id: 22,
    topic: '浏览器',
    q: '事件对象的 currentTarget 指向谁？',
    options: ['实际触发事件的最深元素', '绑定监听器的那个元素', 'document', 'window'],
    answer: 1,
    explain: 'target 是实际触发的元素，currentTarget 是当前正在执行监听器的元素，委托时通常用 target 判断来源。'
  },
  {
    id: 23,
    topic: '浏览器',
    q: 'addEventListener 第三个参数传 true 表示在哪个阶段触发？',
    options: ['冒泡阶段', '捕获阶段', '只在目标阶段', '不触发'],
    answer: 1,
    explain: '第三个参数是 useCapture。为 true 时在捕获阶段触发，常用于需要先于子元素拦截的场景。'
  },
  {
    id: 24,
    topic: '浏览器',
    q: '关于 localStorage，哪句话是对的？',
    options: ['写入是异步的', '只能存字符串，读写是同步的', '会自动过期', '可以跨域共享'],
    answer: 1,
    explain: 'localStorage 的 get/set 是同步 API，存对象需要 JSON 序列化。同源页面共享，但不会自动过期。'
  },
  {
    id: 25,
    topic: '浏览器',
    q: 'sessionStorage 的生命周期是？',
    options: ['关闭浏览器才清空', '关闭标签页即清空，同标签页刷新保留', '跨标签页共享', '永久保存'],
    answer: 1,
    explain: 'sessionStorage 按标签页隔离，刷新还在，关闭标签页或浏览器即清空；新开的标签页不共享。'
  },
  {
    id: 26,
    topic: '安全',
    q: 'HttpOnly 属性的 Cookie 有什么特点？',
    options: ['前端可以读写', '前端 JS 读不到，只能随请求发送', '只对 HTTPS 生效', '会被 localStorage 覆盖'],
    answer: 1,
    explain: 'HttpOnly 让 document.cookie 读不到该 Cookie，降低 XSS 窃取会话的风险，但它仍可能被 CSRF 利用。'
  },
  {
    id: 27,
    topic: '网络',
    q: '下面哪种请求一定会触发 CORS 预检（OPTIONS）？',
    options: ['任意跨域 GET', 'POST 且 Content-Type 为 application/json', 'GET 且 Content-Type 为 text/plain', '同源请求'],
    answer: 1,
    explain: '非简单请求会先预检。application/json、自定义请求头、PUT/DELETE 等都不在简单请求范围内。'
  },
  {
    id: 28,
    topic: '网络',
    q: 'HTTP 304 表示什么？',
    options: ['服务器返回了完整的新资源', '协商缓存命中，响应通常没有 body', '强制清空缓存', '资源已被删除'],
    answer: 1,
    explain: '304 Not Modified 表示客户端缓存的副本仍然有效，服务器只返回响应头，浏览器直接复用本地资源。'
  },
  {
    id: 29,
    topic: '网络',
    q: 'Cache-Control: no-store 的含义是？',
    options: ['可以缓存但每次校验', '完全不存储', '缓存 10 分钟', '只缓存 HTML'],
    answer: 1,
    explain: 'no-store 要求浏览器和中间缓存都不要保存响应；no-cache 才是「可以存，但每次使用前要校验」。'
  },
  {
    id: 30,
    topic: '网络',
    q: '下面哪个 HTTP 方法是幂等的？',
    options: ['POST', 'GET', 'PATCH', '以上都不是'],
    answer: 1,
    explain: 'GET 多次执行不会改变资源状态。PUT、DELETE 在语义上也是幂等的，POST 和 PATCH 通常不是。'
  },
  {
    id: 31,
    topic: '网络',
    q: 'HTTP/2 相比 HTTP/1.1 最关键的改进是？',
    options: ['解决了 TCP 层队头阻塞', '在同一个连接上多路复用请求', '强制使用 HTTPS', '不再需要请求头压缩'],
    answer: 1,
    explain: 'HTTP/2 在一个 TCP 连接上并行传输多个流，解决了应用层的队头阻塞；TCP 层的丢包阻塞仍然存在，需要 HTTP/3 的 QUIC。'
  },
  {
    id: 32,
    topic: '网络',
    q: 'Server-Sent Events（SSE）的通信方向是？',
    options: ['客户端到服务器单向', '服务器到客户端单向，基于 HTTP', '全双工', '需要 UDP'],
    answer: 1,
    explain: 'SSE 是服务器持续向客户端推送文本流，天然支持断线重连，适合 AI 流式输出、通知这类单向场景。',
    link: { to: '/post/4', label: '给博客接上 DeepSeek SSE 流式 AI 助手' }
  },
  {
    id: 33,
    topic: '网络',
    q: 'WebSocket 握手成功时返回的状态码是？',
    options: ['200 OK', '101 Switching Protocols', '204 No Content', '426 Upgrade Required'],
    answer: 1,
    explain: '客户端发送 Upgrade: websocket，服务端同意后返回 101，连接从 HTTP 升级为全双工协议。'
  },
  {
    id: 34,
    topic: '浏览器',
    q: 'Service Worker 能注册在什么环境下？',
    options: ['任意 http 页面', '需要 HTTPS，localhost 例外', '只在 Node 里运行', '不需要注册'],
    answer: 1,
    explain: 'Service Worker 能拦截网络请求，权限敏感，所以要求安全上下文；本地开发用 localhost 被视作安全。'
  },
  {
    id: 35,
    topic: '浏览器',
    q: '带 defer 的脚本什么时候执行？',
    options: ['下载完立即执行，顺序不定', '按文档顺序在 DOMContentLoaded 前执行', '在 load 之后执行', '不执行'],
    answer: 1,
    explain: 'defer 脚本并行下载，等 HTML 解析完成后按出现顺序执行；async 则是下载完立即执行，顺序不定。'
  },
  {
    id: 36,
    topic: '性能',
    q: 'requestAnimationFrame 的回调通常何时执行？',
    options: ['在宏任务队列末尾', '在下一帧绘制前，随屏幕刷新率触发', '每隔 100ms 一次', '在 DOMContentLoaded 时'],
    answer: 1,
    explain: 'rAF 与浏览器绘制对齐，通常在刷新率对应的时机执行（60Hz 约 16.7ms），适合做动画。'
  },
  {
    id: 37,
    topic: 'CSS',
    q: '修改下面哪个属性会触发布局重排（reflow）？',
    options: ['color', 'width', 'visibility', 'background-image'],
    answer: 1,
    explain: 'width 参与布局计算，会触发重排；color、visibility、背景图通常只需重绘，不改变布局。'
  },
  {
    id: 38,
    topic: 'CSS',
    q: '修改 transform 通常会产生什么效果？',
    options: ['触发重排和重绘', '通常跳过重排，可作为合成层处理', '只能在定位元素上使用', '会改变文档流'],
    answer: 1,
    explain: 'transform 和 opacity 可以交给合成器处理，不参与布局，动画性能通常优于改 top / left。'
  },
  {
    id: 39,
    topic: 'CSS',
    q: '关于 will-change 的使用，哪句是对的？',
    options: ['越多越好', '滥用会创建过多合成层，增加内存开销', '会让页面变慢，应禁止使用', '只对文字生效'],
    answer: 1,
    explain: 'will-change 是给浏览器的性能提示。只在真正要做动画的元素上短暂使用，长期挂着会白白占用显存。'
  },
  {
    id: 40,
    topic: 'CSS',
    q: '下面哪个声明会创建 BFC（块级格式化上下文）？',
    options: ['display: block', 'display: flow-root', 'position: static', 'visibility: visible'],
    answer: 1,
    explain: 'flow-root 专为创建 BFC 设计。overflow 非 visible、float、绝对定位、flex/grid item 也会创建 BFC。'
  },
  {
    id: 41,
    topic: 'CSS',
    q: '关于选择器优先级，哪句是对的？',
    options: ['class 高于 id', '行内样式高于 id 选择器', '元素选择器高于 class', '!important 优先级最低'],
    answer: 1,
    explain: '优先级大致为：!important > 行内样式 > id > class / 属性 / 伪类 > 元素 / 伪元素。'
  },
  {
    id: 42,
    topic: 'CSS',
    q: 'box-sizing: border-box 下，width 包含什么？',
    options: ['只含内容区', '包含 padding 和 border', '只影响高度', '会禁用 padding'],
    answer: 1,
    explain: 'border-box 让 width 包含 content + padding + border，布局计算更直观，通常是项目里的全局默认值。'
  },
  {
    id: 43,
    topic: 'CSS',
    q: 'position: sticky 生效的条件是？',
    options: ['设置 position 即可', '需要 top / bottom 等阈值，且祖先不能截断滚动', '只能在 body 上使用', '不能和 z-index 一起用'],
    answer: 1,
    explain: 'sticky 是相对最近滚动容器的粘性定位，必须给出阈值；祖先元素 overflow: hidden 或高度受限时常常会失效。'
  },
  {
    id: 44,
    topic: 'CSS',
    q: '下面哪个不会创建新的层叠上下文？',
    options: ['opacity: 0.99', 'position: relative 且 z-index: auto', 'transform: translateZ(0)', 'filter: blur(1px)'],
    answer: 1,
    explain: 'position: relative 只有在 z-index 不是 auto 时才创建层叠上下文；opacity < 1、transform、filter 都会创建。'
  },
  {
    id: 45,
    topic: 'CSS',
    q: 'flex: 1 展开后等于？',
    options: ['1 1 auto', '1 1 0%', '0 1 auto', '1 0 auto'],
    answer: 1,
    explain: 'flex: 1 是 flex-grow: 1、flex-shrink: 1、flex-basis: 0% 的简写，所以各项按比例瓜分剩余空间。'
  },
  {
    id: 46,
    topic: 'CSS',
    q: '在 flex 容器里给子元素设置 margin: auto 会怎样？',
    options: ['无效', '可在主轴或交叉轴分配剩余空间，实现居中', '只能水平居中', '会报错'],
    answer: 1,
    explain: 'flex 布局中 auto margin 会吸收剩余空间，margin: auto 即可实现单轴或双轴居中，也能做两端对齐。'
  },
  {
    id: 47,
    topic: 'CSS',
    q: ':is() 选择器的特异性怎么算？',
    options: ['取参数中最低的', '取参数中最高的', '等同于 *', '不计入特异性'],
    answer: 1,
    explain: ':is() 和 :not() 的特异性取参数列表中最高的一项，这是它们和 :where()（特异性为 0）的关键区别。'
  },
  {
    id: 48,
    topic: 'CSS',
    q: 'clamp(1rem, 2.5vw, 2rem) 的行为是？',
    options: ['总是返回中间值', '小于最小值取最小，大于最大值取最大', '返回三个值中的最大值', '只支持 px 单位'],
    answer: 1,
    explain: 'clamp(min, preferred, max) 把首选值夹在上下限之间，适合做流体字号。'
  },
  {
    id: 49,
    topic: 'CSS',
    q: 'prefers-reduced-motion 媒体查询用于？',
    options: ['检测电池电量', '读取用户是否偏好减少动态效果', '检测屏幕刷新率', '检测浏览器是否支持动画'],
    answer: 1,
    explain: '当系统开启「减少动态效果」时，应关闭或弱化动画、视差和自动播放，避免引起不适。'
  },
  {
    id: 50,
    topic: 'Vue',
    q: 'Vue 3 的 ref 在 JS 和模板里分别怎么访问？',
    options: ['两处都不需要 .value', 'JS 中要 .value，模板中自动解包', '只能存基本类型', '修改不会触发更新'],
    answer: 1,
    explain: 'script 里通过 ref.value 读写，模板里 Vue 会自动解包。reactive 对象则不需要 .value。'
  },
  {
    id: 51,
    topic: 'Vue',
    q: 'computed 相比普通函数调用的关键优势是？',
    options: ['每次访问都重新计算', '依赖不变时使用缓存', '不能依赖 ref', '必须手动调用'],
    answer: 1,
    explain: 'computed 会追踪依赖，依赖变化才重新求值；在模板里多次使用不会重复计算。'
  },
  {
    id: 52,
    topic: 'Vue',
    q: 'watchEffect 的特点是什么？',
    options: ['需要手动列出依赖', '自动收集依赖，并立即执行一次', '只在组件卸载时执行', '不能访问响应式数据'],
    answer: 1,
    explain: 'watchEffect 会立即运行一次，运行时访问到的响应式数据自动成为依赖；watch 则需要显式指定来源。'
  },
  {
    id: 53,
    topic: 'Vue',
    q: 'v-if 和 v-show 的区别是？',
    options: ['v-show 会销毁组件', 'v-if 销毁重建，v-show 只切换 display', '两者完全等价', 'v-if 不能用于模板'],
    answer: 1,
    explain: 'v-if 有真实的创建/销毁开销，v-show 只改 CSS。频繁切换用 v-show，条件很少变用 v-if。'
  },
  {
    id: 54,
    topic: 'Vue',
    q: 'v-for 用 index 作为 key 的问题是什么？',
    options: ['性能最好，始终推荐', '列表插入或删除时可能导致状态错位', '会阻止渲染', '只影响样式'],
    answer: 1,
    explain: 'index 会随位置变化，Vue 复用节点后可能把输入框状态、组件状态错配到别的项上。应使用稳定唯一的 id。'
  },
  {
    id: 55,
    topic: 'Vue',
    q: 'nextTick 的回调在什么时候执行？',
    options: ['在数据修改前', '在 DOM 更新完成后', '替代 mounted', '只用于 SSR'],
    answer: 1,
    explain: 'Vue 的 DOM 更新是异步批处理的，改完数据后想读取最新 DOM，需要 await nextTick()。'
  },
  {
    id: 56,
    topic: 'Vue',
    q: '被 keep-alive 缓存的组件，切换时触发哪对生命周期？',
    options: ['created / destroyed', 'activated / deactivated', '只有 mounted', 'beforeUnmount / updated'],
    answer: 1,
    explain: '首次进入仍会 mounted，之后在缓存中切换只触发 activated 和 deactivated，可用于恢复滚动位置或刷新数据。'
  },
  {
    id: 57,
    topic: 'Vue',
    q: 'provide / inject 传递的数据默认是响应式的吗？',
    options: ['默认就是响应式的', '传入 ref 或 reactive 才会响应式更新', '只能传字符串', '只能向下传递一层'],
    answer: 1,
    explain: 'provide 只是把值传下去，不会自动建立响应式。传 ref / reactive，或提供修改方法，才能让后代跟着更新。'
  },
  {
    id: 58,
    topic: 'Vue',
    q: 'Pinia 相比 Vuex 3，移除了哪个概念？',
    options: ['state', 'getters', 'mutations', 'actions'],
    answer: 2,
    explain: 'Pinia 去掉了 mutations，直接通过 action 或 store 实例修改 state，类型推导也更简单。'
  },
  {
    id: 59,
    topic: 'Vue',
    q: 'Vue 3 组件上使用 v-model，默认对应哪组 prop / event？',
    options: ['value + input', 'modelValue + update:modelValue', 'props + emit 任意命名', 'v-model 不能用于组件'],
    answer: 1,
    explain: 'Vue 3 把默认绑定统一成 modelValue 和 update:modelValue，需要多个 v-model 时可以用参数区分。'
  },
  {
    id: 60,
    topic: 'Vue',
    q: 'shallowRef 的更新行为是？',
    options: ['深层修改也会触发', '只有整体替换 .value 才触发', '不能存对象', '会自动深拷贝'],
    answer: 1,
    explain: 'shallowRef 只监听 .value 的替换，不追踪内部属性的变化。适合存大型只读数据或第三方实例。'
  },
  {
    id: 61,
    topic: '安全',
    q: '使用 v-html 渲染用户内容的风险是？',
    options: ['会自动转义，没有风险', '存在 XSS 风险，内容必须可信或先净化', '只能渲染纯文本', '会阻止事件绑定'],
    answer: 1,
    explain: 'v-html 会把字符串当 HTML 插入，脚本和事件属性都可能执行。渲染用户输入前必须做白名单净化。'
  },
  {
    id: 62,
    topic: '工程化',
    q: 'Vite 开发服务器启动快的主要原因是？',
    options: ['先全量打包再启动', '利用浏览器原生 ESM 按需编译', '必须配合 webpack', '不支持热更新'],
    answer: 1,
    explain: 'Vite 开发时不打包，浏览器请求哪个模块就编译哪个；生产构建才交给 Rollup 做打包和优化。'
  },
  {
    id: 63,
    topic: '工程化',
    q: 'tree shaking 能生效，主要依赖什么？',
    options: ['CommonJS 的动态 require', 'ESM 的静态导入导出结构', '开启 sourcemap', '手动删除未使用函数'],
    answer: 1,
    explain: 'ESM 的导入导出在编译期可静态分析，打包器才能安全地删除未引用代码；package.json 的 sideEffects 也参与判断。'
  },
  {
    id: 64,
    topic: '工程化',
    q: '动态 import() 的返回值是什么？',
    options: ['同步返回模块', '返回 Promise，可用于代码分割', '只能加载 JSON', '会在构建时报错'],
    answer: 1,
    explain: 'import() 异步加载模块并返回 Promise，打包器会据此把目标拆成独立 chunk，按需加载。'
  },
  {
    id: 65,
    topic: '工程化',
    q: 'SSR 水合（hydration）不匹配最常见的原因是？',
    options: ['CSS 加载失败', '服务端与客户端首屏渲染结果不一致', '接口返回 404', 'Vue 版本过低'],
    answer: 1,
    explain: '用了 Date.now()、随机数、浏览器专属 API，或两端数据不同，都会让首屏结构对不上，Vue 会警告并重新渲染。'
  },
  {
    id: 66,
    topic: '工程化',
    q: 'qiankun 的 JS 沙箱主要解决什么问题？',
    options: ['跨域请求', '隔离子应用对全局变量的污染', '代码压缩', '替代前端路由'],
    answer: 1,
    explain: '沙箱通过 Proxy 劫持 window，让子应用读写全局变量时互不干扰，同时配合样式隔离避免冲突。',
    link: { to: '/post/5', label: 'qiankun 微前端基座落地' }
  },
  {
    id: 67,
    topic: '安全',
    q: 'XSS 和 CSRF 的核心区别是？',
    options: ['两者完全相同', 'XSS 注入脚本，CSRF 借用用户身份发起请求', 'CSRF 注入脚本，XSS 借用身份', '都只影响 CSS'],
    answer: 1,
    explain: 'XSS 是让恶意脚本在页面里执行；CSRF 是诱导已登录用户的浏览器向目标站发送请求，攻击者并不读取响应。'
  },
  {
    id: 68,
    topic: '安全',
    q: 'Cookie 的 SameSite 属性主要用于？',
    options: ['防止 SQL 注入', '限制跨站请求携带 Cookie，缓解 CSRF', '加密 Cookie 内容', '让 Cookie 永不过期'],
    answer: 1,
    explain: 'SameSite=Lax / Strict 能减少跨站请求自动携带 Cookie；它缓解 CSRF，但不能替代 CSRF Token。'
  },
  {
    id: 69,
    topic: '安全',
    q: 'Content-Security-Policy（CSP）的作用是？',
    options: ['压缩静态资源', '通过响应头限制可加载的资源来源，缓解 XSS', '替代 HTTPS', '只对图片生效'],
    answer: 1,
    explain: 'CSP 白名单式地限制脚本、样式、图片等来源，能显著降低 XSS 成功率，但配置不当也会误伤内联脚本。'
  },
  {
    id: 70,
    topic: '安全',
    q: '关于 JWT 的 payload，哪句是对的？',
    options: ['内容是加密的', '只是 Base64 编码，可被读取，不能放敏感信息', '不能设置过期时间', '必须存数据库'],
    answer: 1,
    explain: 'JWT 只保证签名不可篡改，payload 是明文可解码的。敏感数据应放在服务端，过期时间用 exp 声明。'
  },
  {
    id: 71,
    topic: '安全',
    q: 'HTTPS 主要防范什么？',
    options: ['XSS', '窃听和中间人攻击', '让页面渲染更快', '替代登录鉴权'],
    answer: 1,
    explain: 'TLS 加密传输并校验证书，防窃听和中间人篡改；它不能阻止应用层的 XSS 或越权。'
  },
  {
    id: 72,
    topic: 'JavaScript',
    q: '数组去重最简洁的现代写法是？',
    options: ['arr.filter(Boolean)', '[...new Set(arr)]', 'arr.slice()', 'Array.from(arr)'],
    answer: 1,
    explain: 'Set 天然去重，展开回数组即可。注意它对对象是按引用比较的，对象去重要另想办法。'
  },
  {
    id: 73,
    topic: 'JavaScript',
    q: '防抖（debounce）的行为是？',
    options: ['固定频率执行', '停止触发一段时间后执行一次', '立即执行且不再执行', '每帧执行'],
    answer: 1,
    explain: '防抖在最后一次触发后等待一段时间才执行，适合搜索输入；节流则是固定频率执行，适合滚动监听。'
  },
  {
    id: 74,
    topic: '浏览器',
    q: 'IntersectionObserver 适合做什么？',
    options: ['监听键盘输入', '异步观察元素是否进入视口', '替代 fetch', '只能监听图片'],
    answer: 1,
    explain: '它由浏览器异步计算交叉状态，适合图片懒加载、曝光统计和无限滚动，比监听 scroll 事件省性能。'
  },
  {
    id: 75,
    topic: '性能',
    q: 'img 标签设置 loading="lazy" 的效果是？',
    options: ['立即加载所有图片', '延迟加载视口外的图片', '禁用图片缓存', '只对 iframe 生效'],
    answer: 1,
    explain: '浏览器会等图片接近视口时才发起请求，减少首屏带宽和请求数；关键首屏图片不要加，避免拖慢 LCP。'
  }
]

export default questions
