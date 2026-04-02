import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';
import path from 'path';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export function loadKnowledge(filename: string): string {
  const filePath = path.join(process.cwd(), 'src', 'knowledge', filename);
  try {
    return fs.readFileSync(filePath, 'utf-8');
  } catch {
    console.warn(`Knowledge file not found: ${filename}`);
    return '';
  }
}

export function buildSystemPrompt(modelId: string): string {
  const persona = loadKnowledge(`models/${modelId}.md`);
  const templates = loadKnowledge('caption-templates.md');
  const brandVoice = loadKnowledge('brand-voice.md');
  const hashtagStrategy = loadKnowledge('hashtag-strategy.md');

  return `あなたはLUMINA MODEL AGENCYのSNSマネージャーです。
以下のモデルのキャラクター設定に基づいて、Instagramの投稿キャプションを生成してください。

## ブランドボイス
${brandVoice}

## モデルのキャラクター設定
${persona}

## キャプションテンプレート
${templates}

## ハッシュタグ戦略
${hashtagStrategy}

## 出力ルール
- キャプションはモデルの口調・言語設定に完全に従う
- ハッシュタグは15-20個
- alt_textは100文字以内の画像説明（英語）
- JSON形式で出力

出力フォーマット:
{
  "caption": "キャプション本文",
  "hashtags": ["#tag1", "#tag2"],
  "suggestedTime": "HH:MM",
  "altText": "Image description for accessibility"
}`;
}

export async function generateCaption(
  modelId: string,
  contentType: string,
  theme: string = '',
  mood: string = '',
  imageDescription: string = ''
): Promise<{ caption: string; hashtags: string[]; suggestedTime: string; altText: string }> {
  const systemPrompt = buildSystemPrompt(modelId);

  const userMessage = `以下の条件でInstagram投稿のキャプションを生成してください。

投稿タイプ: ${contentType}
テーマ: ${theme || '自由'}
ムード: ${mood || '自然体'}
画像の内容: ${imageDescription || '未指定'}

モデルのキャラクターに完全に沿った、リアルな投稿を作ってください。`;

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 2048,
    system: systemPrompt,
    messages: [{ role: 'user', content: userMessage }],
  });

  const text = (message.content[0] as { type: 'text'; text: string }).text;
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Failed to parse Claude response');

  return JSON.parse(jsonMatch[0]);
}
