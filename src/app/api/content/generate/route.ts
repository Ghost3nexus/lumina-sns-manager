import { NextResponse } from 'next/server';
import { generateCaption } from '@/lib/claude';
import type { GenerateRequest } from '@/types';

export async function POST(request: Request) {
  try {
    const body: GenerateRequest = await request.json();
    const { modelId, contentType, theme, mood, imageUrls } = body;

    if (!modelId || !contentType) {
      return NextResponse.json({ error: 'modelId and contentType required' }, { status: 400 });
    }

    const result = await generateCaption(
      modelId,
      contentType,
      theme,
      mood,
      imageUrls?.length ? `${imageUrls.length} images provided` : ''
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Content generation error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Generation failed' },
      { status: 500 }
    );
  }
}
