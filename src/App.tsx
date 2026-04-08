import { useState } from 'react';
import axios from 'axios';
import { Background } from './components/Background';
import { Header } from './components/Header';
import { ModeSelector, Mode } from './components/ModeSelector';
import { UploadZone } from './components/UploadZone';
import { TransformButton } from './components/TransformButton';
import { ProgressSection } from './components/ProgressSection';
import { ResultsSection } from './components/ResultsSection';
import { Footer } from './components/Footer';

// n8n Webhooks
const WEBHOOKS = {
  studioShot: "https://n8n.khalilislam.cfd/webhook/StudioShot",
  ugcVideo: "https://n8n.khalilislam.cfd/webhook/UgcVideo",
  checkStatus: "https://n8n.khalilislam.cfd/webhook/check-status"
};

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export default function App() {
  const [selectedMode, setSelectedMode] = useState<Mode>('studio');
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ url: string; type: 'image' | 'video' } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pollForResult = async (jobId: string): Promise<{ outputUrl?: string; url?: string; type?: 'image' | 'video' }> => {
    while (true) {
      await sleep(5000); // Wait 5 seconds
      
      try {
        const response = await axios.get('/api/proxy/check-status', {
          params: {
            jobId,
            webhookUrl: WEBHOOKS.checkStatus
          }
        });
        
        const data = response.data;
        
        if (data.status === "done") return data;
        if (data.status === "error") throw new Error(data.message || 'Transformation failed');
        // If "processing" or other, continue loop
      } catch (err: any) {
        if (err.response?.status === 404) {
          throw new Error('Status Check Failed (404): The n8n status webhook was not found. Please check if your n8n workflow is active and the URL is correct.');
        }
        throw err;
      }
    }
  };

  const handleTransform = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('mode', selectedMode);
      
      const webhookUrl = selectedMode === 'studio' ? WEBHOOKS.studioShot : WEBHOOKS.ugcVideo;
      formData.append('webhookUrl', webhookUrl);
      
      const response = await axios.post('/api/proxy/transform', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      const initialData = response.data;
      
      if (!initialData.jobId) {
        // Fallback if the webhook returns the result immediately instead of a jobId
        if (initialData.outputUrl || initialData.url) {
          setResult({ 
            url: initialData.outputUrl || initialData.url, 
            type: initialData.type || (selectedMode === 'studio' ? 'image' : 'video') 
          });
          return;
        }
        throw new Error('No jobId received from server');
      }

      // Start polling
      const finalData = await pollForResult(initialData.jobId);
      
      setResult({ 
        url: finalData.outputUrl || finalData.url || '', 
        type: finalData.type || (selectedMode === 'studio' ? 'image' : 'video') 
      });
    } catch (err: any) {
      let msg = 'An unknown error occurred';
      if (axios.isAxiosError(err)) {
        msg = err.response?.data?.error || err.message;
      } else if (err instanceof Error) {
        msg = err.message;
      }
      setError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-gold/30">
      <Background />
      
      <main className="flex-1 flex flex-col items-center px-6 pt-12 pb-24 w-full max-w-7xl mx-auto">
        <Header />
        
        {!result && !isProcessing && (
          <>
            <ModeSelector selectedMode={selectedMode} onSelectMode={setSelectedMode} />
            <UploadZone 
              file={file} 
              onFileSelect={setFile} 
              onError={setError}
              disabled={isProcessing} 
            />
            
            {error && (
              <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-200 text-sm z-10 relative flex flex-col gap-2">
                <p className="font-bold">{error}</p>
                {error.includes('524') && (
                  <div className="mt-2 p-3 bg-black/30 rounded border border-red-500/20 text-xs text-red-300/80 leading-relaxed">
                    <p className="font-semibold mb-1 underline">How to fix this in n8n:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Open your n8n workflow.</li>
                      <li>Add a <strong>"Respond to Webhook"</strong> node at the very beginning.</li>
                      <li>Configure it to return a unique <code>jobId</code> immediately.</li>
                      <li>This prevents Cloudflare from timing out while the image is being processed.</li>
                    </ul>
                  </div>
                )}
              </div>
            )}

            <TransformButton 
              onClick={handleTransform} 
              disabled={!file} 
              isProcessing={isProcessing} 
            />
          </>
        )}

        {isProcessing && <ProgressSection />}

        {result && file && (
          <ResultsSection 
            originalImage={URL.createObjectURL(file)} 
            resultUrl={result.url} 
            type={result.type} 
            onReset={handleReset} 
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
