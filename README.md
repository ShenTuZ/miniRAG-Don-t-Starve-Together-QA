# 饥荒攻略问答网站

这是一个关于饥荒游戏的攻略问答网站，用户可以在这里获取游戏相关的攻略信息。

## 功能特点

- 提供饥荒游戏中简单肉类食物的效果回答，包括生命值、饥饿值、理智值变化及特殊效果
- 展示最新游戏动态和更新信息，并支持跳转到相关页面
- 支持语音输入功能
- 提供饥荒游戏相关的问答功能

## 技术栈

### 前端
- HTML
- CSS
- JavaScript

### 后端
- Node.js
- Express
- Axios
- Cors

## 安装与运行

1. 克隆项目到本地
```bash
git clone <项目地址>
```

2. 进入后端目录并安装依赖
```bash
cd backend
npm install
```

3. 配置环境变量
在`backend`目录下创建`.env`文件，并添加以下内容：
```
SILICONFLOW_API_KEY=你的API密钥
```

4. 启动后端服务
```bash
cd backend
node app.js
```

5. 访问网站
有两种方式访问网站：
- 直接通过后端服务访问：打开浏览器访问 `http://localhost:3001`
- 或者在浏览器中打开`Front-end website/index.html`文件

## 运行Ollama服务（可选，用于本地向量生成）

本项目使用Ollama服务来生成文本向量，以实现本地知识库检索功能。如果要使用此功能，需要：

1. 安装Ollama：访问[Ollama官网](https://ollama.com/)下载并安装
2. 拉取bge-m3模型：在终端运行`ollama pull bge-m3`
3. 启动Ollama服务：通常安装后会自动启动，可以通过`ollama serve`手动启动

如果不想使用本地向量生成功能，可以忽略此步骤，系统会静默处理向量生成错误并使用默认的API问答模式。

## 测试修复

1. 确保后端服务正在运行（应该在http://localhost:3001端口）
2. 在浏览器中访问http://localhost:3001
3. 在输入框中输入问题，例如"烤肉串有什么作用？"
4. 如果Ollama服务未运行，系统会自动降级到仅使用API模式
5. 如果看到回答，说明修复成功

## 注意事项

- 后端服务默认运行在端口3001
- 前端页面需要通过本地服务器访问，不能直接打开文件
- 需要配置正确的API密钥才能使用问答功能
- 上传到GitHub时，敏感文件和大型模型文件会被忽略

## 常见问题排查

1. **网络连接错误**：确保后端服务正在运行，并且前端可以通过配置的API端点访问到后端
2. **CORS错误**：检查后端的CORS配置是否包含了前端的访问源
3. **API密钥问题**：确认`.env`文件中的API密钥配置正确且有效
4. **Ollama服务连接错误**：如果遇到`net::ERR_CONNECTION_REFUSED http://localhost:11434/api/embeddings`错误，说明本地Ollama服务未运行。可以安装并启动Ollama服务，或者忽略此错误，系统会自动降级到仅使用API模式

## 文件结构

- `Front-end website/` - 前端代码
- `backend/` - 后端代码
- `data/` - 数据文件
- `vosk/` - 语音识别模型文件（本地使用，不上传到GitHub）