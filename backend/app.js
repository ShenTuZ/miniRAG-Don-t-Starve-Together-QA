require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

// 配置CORS（确保包含前端地址）
app.use(cors({
  origin: ['http://127.0.0.1:5500', 'http://localhost:5500', 'http://127.0.0.1:3000', 'http://localhost:3000'],
  methods: ['POST']
}));

app.use(express.json());

// 提供前端静态文件
app.use(express.static('../Front-end website'));

// 从环境变量获取API密钥
const API_KEY = process.env.SILICONFLOW_API_KEY;

app.post('/api/chat', async (req, res) => {
  try {
    const response = await axios.post('https://api.siliconflow.cn/v1/chat/completions', req.body, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('API Error:', error.response?.data || error.message);
    res.status(500).json({ 
      error: 'API调用失败',
      details: error.message 
    });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`后端代理服务运行在 http://localhost:${PORT}`);
  console.log(`已允许的前端源：${['http://127.0.0.1:5500', 'http://localhost:5500', 'http://127.0.0.1:3000', 'http://localhost:3000'].join(', ')}`);
});
