import type { ChatMessage, WhiteboardElement } from '../types';
import { buildDiagramTemplate, type DiagramTemplate } from './diagramRenderer';

export interface AIResponseResult {
  text: string;
  diagram: DiagramTemplate | null;
  topic: string;
}

export const mockAIEngine = {
  generateResponse(
    prompt: string,
    history: ChatMessage[],
    currentElements: WhiteboardElement[]
  ): AIResponseResult {
    const q = prompt.trim().toLowerCase();

    if (q.includes('summarize') && q.includes('whiteboard')) {
      const nodeCount = currentElements.filter((e) => e.type !== 'connector').length;
      const connCount = currentElements.filter((e) => e.type === 'connector').length;
      const labels = currentElements
        .filter((e) => e.text)
        .map((e) => e.text)
        .slice(0, 5)
        .join(', ');

      return {
        topic: 'summary',
        diagram: null,
        text:
          nodeCount === 0
            ? 'The whiteboard is currently empty. Ask me to explain a concept—such as neural networks, blockchain, or photosynthesis—and I will generate a synchronized visual diagram.'
            : `Your whiteboard currently contains ${nodeCount} visual elements and ${connCount} connections${labels ? `, including: ${labels}` : ''}. You can drag, recolor, or ask me to expand any part of this diagram.`,
      };
    }

    if (q.includes('neural')) {
      return {
        topic: 'neural-network',
        diagram: buildDiagramTemplate('neural network'),
        text: 'A neural network processes information in layers. First, raw features enter the Input Layer. Next, Hidden Layers apply learned weights and activation functions (like ReLU) to extract patterns. Finally, the Output Layer produces a prediction. Watch the whiteboard as each layer and connection is rendered.',
      };
    }

    if (q.includes('blockchain')) {
      return {
        topic: 'blockchain',
        diagram: buildDiagramTemplate('blockchain'),
        text: 'A blockchain is a distributed, tamper-evident ledger. Transactions are verified and bundled into a Block, which is then hashed using SHA-256. Because each block stores the previous block’s hash, any alteration breaks the chain. I have mapped this flow on your whiteboard.',
      };
    }

    if (q.includes('photosynthesis')) {
      return {
        topic: 'photosynthesis',
        diagram: buildDiagramTemplate('photosynthesis'),
        text: 'Photosynthesis converts light energy into chemical energy. Plants absorb Sunlight, Water (H₂O), and Carbon Dioxide (CO₂) into the Chloroplast, where light-dependent reactions and the Calvin Cycle produce Glucose (C₆H₁₂O₆) and release Oxygen (O₂).',
      };
    }

    if (q.includes('machine learning') || q.includes('ml')) {
      return {
        topic: 'machine-learning',
        diagram: buildDiagramTemplate('machine learning'),
        text: 'Machine learning builds predictive models from data. Input Data feeds into a Training Loop that minimizes prediction error via gradient descent, producing a Trained Model capable of real-time inference on new inputs.',
      };
    }

    if (q.includes('break') || q.includes('steps') || q.includes('diagram') || q.includes('example')) {
      const lastTopic = [...history].reverse().find((m) => m.diagramTopic)?.diagramTopic || 'flowchart';
      return {
        topic: lastTopic,
        diagram: buildDiagramTemplate(lastTopic),
        text: `Here is a structured visual breakdown. I have organized the core stages into connected nodes on the whiteboard so you can inspect, move, or annotate each step directly.`,
      };
    }

    return {
      topic: 'generic-flowchart',
      diagram: buildDiagramTemplate(prompt),
      text: `I have analyzed your question: "${prompt.trim()}". To make this clear, I structured the key stages—Input, Process, Decision, and Output—on the whiteboard. You can click any node to edit its label or ask me to dive deeper into a specific stage.`,
    };
  },
};
