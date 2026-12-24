import type { WhiteboardElement } from '../types';

export interface DiagramStep {
  elements: WhiteboardElement[];
  highlightIds: string[];
  caption: string;
}

export interface DiagramTemplate {
  id: string;
  title: string;
  steps: DiagramStep[];
}

const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export function buildDiagramTemplate(topic: string): DiagramTemplate {
  const t = topic.toLowerCase();

  if (t.includes('neural') || t.includes('deep learning')) {
    const in1 = uid('nn-in');
    const h1 = uid('nn-h1');
    const h2 = uid('nn-h2');
    const out = uid('nn-out');
    return {
      id: 'neural-network',
      title: 'Neural Network Architecture',
      steps: [
        {
          caption: 'Initializing Input Layer',
          highlightIds: [in1],
          elements: [
            {
              id: in1,
              type: 'node',
              x: 90,
              y: 160,
              width: 150,
              height: 58,
              text: 'Input Layer',
              sublabel: 'Features x₁, x₂, x₃',
              fill: '#FFFFFF',
              stroke: '#526C60',
              textColor: '#202C2A',
            },
          ],
        },
        {
          caption: 'Adding Hidden Layers & Weights',
          highlightIds: [h1, h2],
          elements: [
            {
              id: h1,
              type: 'node',
              x: 320,
              y: 100,
              width: 160,
              height: 58,
              text: 'Hidden Layer 1',
              sublabel: 'Weighted Sum + ReLU',
              fill: '#EEEDE6',
              stroke: '#526C60',
              textColor: '#202C2A',
            },
            {
              id: h2,
              type: 'node',
              x: 320,
              y: 220,
              width: 160,
              height: 58,
              text: 'Hidden Layer 2',
              sublabel: 'Pattern Abstraction',
              fill: '#EEEDE6',
              stroke: '#526C60',
              textColor: '#202C2A',
            },
            {
              id: uid('c'),
              type: 'connector',
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              fromId: in1,
              toId: h1,
              stroke: '#819687',
            },
            {
              id: uid('c'),
              type: 'connector',
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              fromId: in1,
              toId: h2,
              stroke: '#819687',
            },
          ],
        },
        {
          caption: 'Connecting Output Layer',
          highlightIds: [out],
          elements: [
            {
              id: out,
              type: 'node',
              x: 560,
              y: 160,
              width: 150,
              height: 58,
              text: 'Output Layer',
              sublabel: 'Prediction ŷ',
              fill: '#FFFFFF',
              stroke: '#C6A77B',
              textColor: '#202C2A',
            },
            {
              id: uid('c'),
              type: 'connector',
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              fromId: h1,
              toId: out,
              stroke: '#819687',
            },
            {
              id: uid('c'),
              type: 'connector',
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              fromId: h2,
              toId: out,
              stroke: '#819687',
            },
            {
              id: uid('eq'),
              type: 'equation',
              x: 280,
              y: 315,
              width: 240,
              height: 54,
              text: 'y = σ(W · x + b)',
              sublabel: 'Activation Function',
              fill: '#FFFFFF',
              stroke: '#E4E3DB',
              textColor: '#202C2A',
            },
          ],
        },
      ],
    };
  }

  if (t.includes('blockchain') || t.includes('ledger') || t.includes('crypto')) {
    const tx = uid('bc-tx');
    const blk = uid('bc-blk');
    const hash = uid('bc-hash');
    const chain = uid('bc-chain');
    return {
      id: 'blockchain',
      title: 'Blockchain Architecture',
      steps: [
        {
          caption: 'Collecting Transactions',
          highlightIds: [tx],
          elements: [
            {
              id: tx,
              type: 'node',
              x: 60,
              y: 160,
              width: 145,
              height: 58,
              text: 'Transactions',
              sublabel: 'Signed Transfers',
              fill: '#FFFFFF',
              stroke: '#526C60',
            },
          ],
        },
        {
          caption: 'Bundling into Block',
          highlightIds: [blk],
          elements: [
            {
              id: blk,
              type: 'node',
              x: 250,
              y: 160,
              width: 145,
              height: 58,
              text: 'Block #104',
              sublabel: 'Merkle Root + Nonce',
              fill: '#EEEDE6',
              stroke: '#526C60',
            },
            {
              id: uid('c'),
              type: 'connector',
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              fromId: tx,
              toId: blk,
              stroke: '#819687',
            },
          ],
        },
        {
          caption: 'Generating Cryptographic Hash & Linking Chain',
          highlightIds: [hash, chain],
          elements: [
            {
              id: hash,
              type: 'node',
              x: 440,
              y: 160,
              width: 145,
              height: 58,
              text: 'SHA-256 Hash',
              sublabel: '0x9f8a...3c1',
              fill: '#FFFFFF',
              stroke: '#C6A77B',
            },
            {
              id: chain,
              type: 'node',
              x: 630,
              y: 160,
              width: 140,
              height: 58,
              text: 'Immutable Chain',
              sublabel: 'Prev Hash Linked',
              fill: '#EEEDE6',
              stroke: '#526C60',
            },
            {
              id: uid('c'),
              type: 'connector',
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              fromId: blk,
              toId: hash,
              stroke: '#819687',
            },
            {
              id: uid('c'),
              type: 'connector',
              x: 0,
              y: 0,
              width: 0,
              height: 0,
              fromId: hash,
              toId: chain,
              stroke: '#819687',
            },
          ],
        },
      ],
    };
  }

  if (t.includes('photosynthesis') || t.includes('plant') || t.includes('chlorophyll')) {
    const sun = uid('ps-sun');
    const water = uid('ps-h2o');
    const co2 = uid('ps-co2');
    const chloro = uid('ps-chl');
    const gluc = uid('ps-glu');
    const oxy = uid('ps-o2');
    return {
      id: 'photosynthesis',
      title: 'Photosynthesis Process',
      steps: [
        {
          caption: 'Capturing Sunlight, Water & CO₂',
          highlightIds: [sun, water, co2],
          elements: [
            {
              id: sun,
              type: 'node',
              x: 80,
              y: 80,
              width: 140,
              height: 52,
              text: 'Sunlight',
              sublabel: 'Photon Energy',
              fill: '#FFFFFF',
              stroke: '#C6A77B',
            },
            {
              id: water,
              type: 'node',
              x: 80,
              y: 160,
              width: 140,
              height: 52,
              text: 'Water (H₂O)',
              sublabel: 'Absorbed by Roots',
              fill: '#FFFFFF',
              stroke: '#526C60',
            },
            {
              id: co2,
              type: 'node',
              x: 80,
              y: 240,
              width: 140,
              height: 52,
              text: 'CO₂',
              sublabel: 'Via Stomata',
              fill: '#FFFFFF',
              stroke: '#526C60',
            },
          ],
        },
        {
          caption: 'Chloroplast Reaction',
          highlightIds: [chloro],
          elements: [
            {
              id: chloro,
              type: 'node',
              x: 310,
              y: 155,
              width: 165,
              height: 64,
              text: 'Chloroplast',
              sublabel: 'Light + Calvin Cycle',
              fill: '#EEEDE6',
              stroke: '#526C60',
            },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: sun, toId: chloro, stroke: '#819687' },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: water, toId: chloro, stroke: '#819687' },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: co2, toId: chloro, stroke: '#819687' },
          ],
        },
        {
          caption: 'Producing Glucose & Oxygen',
          highlightIds: [gluc, oxy],
          elements: [
            {
              id: gluc,
              type: 'node',
              x: 560,
              y: 115,
              width: 150,
              height: 54,
              text: 'Glucose (C₆H₁₂O₆)',
              sublabel: 'Stored Energy',
              fill: '#FFFFFF',
              stroke: '#C6A77B',
            },
            {
              id: oxy,
              type: 'node',
              x: 560,
              y: 205,
              width: 150,
              height: 54,
              text: 'Oxygen (O₂)',
              sublabel: 'Released to Air',
              fill: '#FFFFFF',
              stroke: '#526C60',
            },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: chloro, toId: gluc, stroke: '#819687' },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: chloro, toId: oxy, stroke: '#819687' },
          ],
        },
      ],
    };
  }

  if (t.includes('machine learning') || t.includes('ml') || t.includes('training')) {
    const data = uid('ml-data');
    const train = uid('ml-train');
    const model = uid('ml-model');
    const pred = uid('ml-pred');
    return {
      id: 'machine-learning',
      title: 'Machine Learning Pipeline',
      steps: [
        {
          caption: 'Ingesting Input Data',
          highlightIds: [data],
          elements: [
            {
              id: data,
              type: 'node',
              x: 60,
              y: 160,
              width: 140,
              height: 56,
              text: 'Input Data',
              sublabel: 'Labeled Dataset',
              fill: '#FFFFFF',
              stroke: '#526C60',
            },
          ],
        },
        {
          caption: 'Training & Optimization',
          highlightIds: [train, model],
          elements: [
            {
              id: train,
              type: 'node',
              x: 245,
              y: 160,
              width: 145,
              height: 56,
              text: 'Training Loop',
              sublabel: 'Gradient Descent',
              fill: '#EEEDE6',
              stroke: '#526C60',
            },
            {
              id: model,
              type: 'node',
              x: 435,
              y: 160,
              width: 140,
              height: 56,
              text: 'Trained Model',
              sublabel: 'Learned Parameters',
              fill: '#FFFFFF',
              stroke: '#C6A77B',
            },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: data, toId: train, stroke: '#819687' },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: train, toId: model, stroke: '#819687' },
          ],
        },
        {
          caption: 'Generating Predictions',
          highlightIds: [pred],
          elements: [
            {
              id: pred,
              type: 'node',
              x: 620,
              y: 160,
              width: 145,
              height: 56,
              text: 'Prediction',
              sublabel: 'Real-time Inference',
              fill: '#EEEDE6',
              stroke: '#526C60',
            },
            { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: model, toId: pred, stroke: '#819687' },
          ],
        },
      ],
    };
  }

  // Generic flowchart fallback
  const s1 = uid('gf-1');
  const s2 = uid('gf-2');
  const s3 = uid('gf-3');
  const s4 = uid('gf-4');
  return {
    id: 'generic-flowchart',
    title: 'Conceptual Flowchart',
    steps: [
      {
        caption: 'Defining Starting Concept',
        highlightIds: [s1],
        elements: [
          {
            id: s1,
            type: 'node',
            x: 70,
            y: 160,
            width: 135,
            height: 56,
            text: 'Start / Input',
            sublabel: 'Core Question',
            fill: '#FFFFFF',
            stroke: '#526C60',
          },
        ],
      },
      {
        caption: 'Structuring Process & Decision',
        highlightIds: [s2, s3],
        elements: [
          {
            id: s2,
            type: 'node',
            x: 250,
            y: 160,
            width: 145,
            height: 56,
            text: 'Process',
            sublabel: 'Analysis & Logic',
            fill: '#EEEDE6',
            stroke: '#526C60',
          },
          {
            id: s3,
            type: 'node',
            x: 440,
            y: 160,
            width: 145,
            height: 56,
            text: 'Decision',
            sublabel: 'Evaluate Criteria',
            fill: '#FFFFFF',
            stroke: '#C6A77B',
          },
          { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: s1, toId: s2, stroke: '#819687' },
          { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: s2, toId: s3, stroke: '#819687' },
        ],
      },
      {
        caption: 'Synthesizing Output',
        highlightIds: [s4],
        elements: [
          {
            id: s4,
            type: 'node',
            x: 630,
            y: 160,
            width: 140,
            height: 56,
            text: 'Output',
            sublabel: 'Visual Summary',
            fill: '#EEEDE6',
            stroke: '#526C60',
          },
          { id: uid('c'), type: 'connector', x: 0, y: 0, width: 0, height: 0, fromId: s3, toId: s4, stroke: '#819687' },
        ],
      },
    ],
  };
}
