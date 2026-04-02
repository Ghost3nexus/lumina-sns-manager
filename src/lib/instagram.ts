const GRAPH_API_BASE = 'https://graph.facebook.com/v21.0';

interface TokenInfo {
  accessToken: string;
  igUserId: string;
}

function getTokenInfo(): TokenInfo {
  const accessToken = process.env.IG_ACCESS_TOKEN;
  const igUserId = process.env.IG_USER_ID;
  if (!accessToken || !igUserId) {
    throw new Error('Instagram credentials not configured');
  }
  return { accessToken, igUserId };
}

export async function createMediaContainer(params: {
  type: 'IMAGE' | 'CAROUSEL' | 'REELS' | 'STORIES';
  imageUrl?: string;
  videoUrl?: string;
  caption?: string;
  children?: string[];
}): Promise<string> {
  const { accessToken, igUserId } = getTokenInfo();
  const body: Record<string, string> = { access_token: accessToken };

  if (params.caption) body.caption = params.caption;

  if (params.type === 'REELS') {
    body.media_type = 'REELS';
    body.video_url = params.videoUrl!;
  } else if (params.type === 'STORIES') {
    body.media_type = 'STORIES';
    body.video_url = params.videoUrl || '';
    body.image_url = params.imageUrl || '';
  } else if (params.type === 'CAROUSEL') {
    body.media_type = 'CAROUSEL';
    body.children = params.children!.join(',');
  } else {
    body.image_url = params.imageUrl!;
  }

  const res = await fetch(`${GRAPH_API_BASE}/${igUserId}/media`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.id;
}

export async function checkContainerStatus(containerId: string): Promise<{
  status: string;
  error?: string;
}> {
  const { accessToken } = getTokenInfo();
  const res = await fetch(
    `${GRAPH_API_BASE}/${containerId}?fields=status_code,status&access_token=${accessToken}`
  );
  const data = await res.json();
  return { status: data.status_code || 'UNKNOWN', error: data.status?.error_message };
}

export async function publishMedia(containerId: string): Promise<string> {
  const { accessToken, igUserId } = getTokenInfo();
  const res = await fetch(`${GRAPH_API_BASE}/${igUserId}/media_publish`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ creation_id: containerId, access_token: accessToken }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.id;
}

export async function getPostInsights(igMediaId: string) {
  const { accessToken } = getTokenInfo();
  const res = await fetch(
    `${GRAPH_API_BASE}/${igMediaId}/insights?metric=impressions,reach,likes,comments,saved&access_token=${accessToken}`
  );
  const data = await res.json();
  const metrics: Record<string, number> = {};
  for (const item of data.data || []) {
    metrics[item.name] = item.values?.[0]?.value || 0;
  }
  return {
    impressions: metrics.impressions || 0,
    reach: metrics.reach || 0,
    likes: metrics.likes || 0,
    comments: metrics.comments || 0,
    saves: metrics.saved || 0,
  };
}
