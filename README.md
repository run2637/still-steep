# 静沏 Still & Steep · 国际版 App 网页

数字设计作业：按 Figma 设计稿（第 03 页 · International APP，390px 手机屏）实现的移动网页，含统一角色入口及三套操作预览。

- 网页地址：https://run2637.github.io/still-steep/
- Figma 设计文件：https://www.figma.com/design/I4UDDP4gK9asS67jZaCLqY/

## 页面与 Figma 画板对应
| 网页 | Figma 画板 |
|---|---|
| `index.html` 扫码启动 | WEB-M / splash · Launch |
| `roles.html` 角色入口 | INT-APP / role selection · Choose a workspace |
| `shop.html` 消费者首页 | WEB-M / home · Home |
| `workspace.html?role=merchant` 商家 | MER-M / identity → 工作台、订单、商品、消息 |
| `workspace.html?role=admin` 超级管理员 | INT-APP / admin-verify → Administration |
| `collection.html` 茶（`?f=raw/black/white` 筛选） | collection · Tea collection / filtered |
| `teaware.html` 陶瓷 · `coffee.html` 云南咖啡 | pottery · Teaware / coffee · Yunnan coffee |
| `product.html?id=P01…P13` 商品详情 + 选规格弹层 | product-Pxx / sku · Choose size sheet |
| `bag.html` 购物袋 | bag · Shopping bag |
| `checkout.html` 付款前确认 | Checkout preview |
| `brew.html` 冲泡指南 · `account.html` 我的 | brew · Brewing guide / account · Account |
| `search.html` 搜索 | search · Search |
| `guide.html` 茶侍 AI · `chat.html` 对话 | quiz · Tea guide / guide-chat |
| `compass.html` 口味罗盘 · `compass-result.html` 结果 | ai-compass / ai-profile |
| `pairing.html` 配餐工作室 | ai-pairing · Pairing studio |
| `packaging.html` 包装 · `origin.html` 地界采茶 | packaging / origin-dijie |
| `qr.html` 网页扫码页 | GitHub Pages 开屏入口 |

- 样式与脚本：`style.css`（Figma 变量与文字样式）、`app.js`（顶栏、底部导航、商品卡、购物袋）、`data.js`（13 件商品内容，取自 Figma）
- 图片：`img/`（商品与场景照片，从 Figma 导出）、`ic/`（App24 图标与品牌标志）
- 设计稿导出：`design.png`（四屏总览）、`home.png`、`detail.png`、`guide.png`、`bag.png`

说明：网页不画手机状态栏（真机自带）。价格为设计稿中的示例美元价；结算为设计预览，不会真实扣款。购物袋只保存在当前浏览器。商家和管理员属于课程演示，操作仅显示样例反馈。
