import axios from 'axios';

const OLLAMA_URL = 'http://localhost:11434/api/generate';

async function verifyHandshake() {
  console.log('🔄 Initiating Phase 2 Handshake with Ollama...');
  
  try {
    const response = await axios.post(OLLAMA_URL, {
      model: 'llama3.2',
      prompt: 'Hello! Respond with a simple JSON object: {"status": "ok"}',
      stream: false,
      format: 'json'
    });

    console.log('✅ Handshake Successful!');
    console.log('Response:', response.data.response);
  } catch (error) {
    console.error('❌ Handshake Failed!');
    console.error(error.message);
    process.exit(1);
  }
}

verifyHandshake();
