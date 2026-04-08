import express from 'express';
import { createServer as createViteServer } from 'vite';
import multer from 'multer';
import axios from 'axios';
import FormData from 'form-data';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const upload = multer({ storage: multer.memoryStorage() });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Proxy route for initial transform
  app.post('/api/proxy/transform', upload.single('image'), async (req: any, res) => {
    try {
      const { mode, webhookUrl } = req.body;
      const file = req.file;

      if (!file) {
        return res.status(400).json({ error: 'No image file uploaded' });
      }

      const formData = new FormData();
      formData.append('image', file.buffer, {
        filename: file.originalname,
        contentType: file.mimetype,
      });
      formData.append('mode', mode);

      console.log(`[Proxy] Starting transform: ${webhookUrl} (Mode: ${mode})`);

      const response = await axios.post(webhookUrl, formData, {
        headers: {
          ...formData.getHeaders(),
        },
        timeout: 300000, // 5 minutes timeout
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      });

      res.json(response.data);
    } catch (error: any) {
      const status = error.response?.status || 500;
      let errorMessage = error.message;
      
      if (status === 524) {
        errorMessage = 'n8n Timeout (524): The transformation is taking too long. Please check your n8n workflow and ensure it responds with a jobId immediately using a "Respond to Webhook" node.';
      }

      console.error('Proxy Error:', errorMessage);
      res.status(status).json({
        error: errorMessage,
        details: error.response?.data
      });
    }
  });

  // Proxy route for status check
  app.get('/api/proxy/check-status', async (req, res) => {
    try {
      const { jobId, webhookUrl } = req.query;
      const fullUrl = `${webhookUrl}?jobId=${jobId}`;
      
      console.log(`[Proxy] Checking status: ${fullUrl}`);
      
      const response = await axios.get(fullUrl, {
        timeout: 60000, // 1 minute for status check
      });
      res.json(response.data);
    } catch (error: any) {
      const status = error.response?.status || 500;
      let errorMessage = error.message;

      if (status === 404) {
        errorMessage = `n8n Webhook Not Found (404): The status check URL returned a 404. Please verify that your n8n workflow is active and the path is correct. URL: ${error.config?.url}`;
      } else if (status === 524) {
        errorMessage = 'Status check timed out. The server is still processing or unavailable.';
      }

      console.error('Status Check Proxy Error:', errorMessage);
      res.status(status).json({
        error: errorMessage,
        details: error.response?.data
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: false,
        watch: {
          usePolling: false,
          ignored: ['**']
        }
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
