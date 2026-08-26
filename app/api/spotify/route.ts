import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const SPOTIFY_REFRESH_TOKEN = process.env.SPOTIFY_REFRESH_TOKEN;

const basic = Buffer.from(
  `${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`
).toString('base64');

async function getAccessToken() {
  const TOKEN_ENDPOINT = process.env.TOKEN_ENDPOINT || 'https://accounts.spotify.com/api/token';
  const response = await fetch(TOKEN_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: SPOTIFY_REFRESH_TOKEN!,
    }),
    cache: 'no-store',
  });

  return response.json();
}

export async function GET() {
  const NOW_PLAYING_ENDPOINT =
    process.env.NOW_PLAYING_ENDPOINT || 'https://api.spotify.com/v1/me/player/currently-playing';

  try {
    const tokenData = await getAccessToken();
    const access_token = tokenData.access_token;

    if (!access_token) {
      console.error('Spotify token error:', tokenData);
      return NextResponse.json({ isPlaying: false });
    }

    const response = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      cache: 'no-store',
    });

    if (response.status === 204 || response.status > 400) {
      return NextResponse.json({ isPlaying: false });
    }

    const song = await response.json();

    if (!song || !song.item) {
      return NextResponse.json({ isPlaying: false });
    }

    const isPlaying = Boolean(song.is_playing);
    const title = song.item.name || '';
    const artist = Array.isArray(song.item.artists)
      ? song.item.artists.map((_artist: any) => _artist.name).join(', ')
      : '';
    const album = song.item.album?.name || '';
    const albumArtUrl = song.item.album?.images?.[0]?.url || '';
    const songUrl = song.item.external_urls?.spotify || '';

    return NextResponse.json(
      {
        isPlaying,
        title,
        artist,
        album,
        albumArtUrl,
        songUrl,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching Spotify data:', error);
    return NextResponse.json({ isPlaying: false });
  }
}
