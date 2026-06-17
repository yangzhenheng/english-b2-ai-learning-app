# english-b2-ai-learning-app

AI 英语 B2 学习助手 Demo，面向希望提升职场英语表达的学习者。页面提供每日学习任务、单词训练、句型训练、中英互译练习、口语表达模板和学习进度记录。数据为 demo 学习内容，可按实际学习计划扩展。

## 核心功能

- 每日学习任务生成与展示
- B2 词汇训练卡片
- 句型训练与示例提示
- 中英互译练习
- 口语表达模板
- 使用 localStorage 保存学习进度

## 技术栈

HTML、CSS、JavaScript、JSON 数据文件、浏览器 localStorage。

## 运行方式

可直接打开 `index.html`。如果浏览器限制本地 JSON 读取，可启动静态服务：

```bash
python -m http.server 8080
```

然后访问 `http://127.0.0.1:8080`。

## 岗位匹配能力

该项目体现小型 AI 学习工具的产品拆解、前端页面实现、JSON 数据组织、学习进度记录和可交互 demo 开发能力，可作为小程序或后台学习工具的原型展示。

## 目录结构

```text
index.html                 页面结构
styles.css                 页面样式
app.js                     交互逻辑
data/day1.json             每日学习任务
data/vocabulary.json       词汇数据
data/speaking_templates.json 口语模板
```

## 演示说明

打开页面后可查看 Day 1 学习任务，切换句型练习，填写翻译内容并保存学习进度。
