# n8n node: Fast TikTok API (free-watermark videos)

Fastest TikTok API for Trend, Hashtag, Search, Music, User, Comment. Real-time, authentic data. No pre-built databases. Provides no-watermark video download links.

This community node runs the [Fast TikTok API (free-watermark videos)](https://apify.com/novi/fast-tiktok-api?fpr=7hce1m) Actor on [Apify](https://apify.com?fpr=7hce1m) and
returns its results to your workflow, one n8n item per result. It also works as a tool for the n8n
AI Agent.

## Installation

1. In n8n, go to **Settings > Community Nodes**.
2. Select **Install**, enter `n8n-nodes-fast-tiktok-api` and confirm.

For self-hosted n8n you can also run `npm install n8n-nodes-fast-tiktok-api` in your n8n custom nodes folder.
See the [n8n community nodes docs](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You need an [Apify account](https://console.apify.com/sign-up?fpr=7hce1m). In the node, pick one of:

- **API Key**: paste your token from [Apify Console > Settings > API & Integrations](https://console.apify.com/settings/integrations).
- **OAuth2**: sign in with Apify (n8n cloud).

The Actor is billed to your Apify account. See the pricing on the [Actor page](https://apify.com/novi/fast-tiktok-api?fpr=7hce1m).

## Parameters

Only the fields you fill in are sent to the Actor; empty fields use the Actor's own defaults.

| Parameter | Type | Default | Description |
|---|---|---|---|
| **📊 What to scrape** (required)<br>`type` | Option | `Trending videos` | Pick a source, then fill in only the fields marked for it below. |
| **🌍 Country**<br>`region` | Option | `United Kingdom` | Country to scrape from. Used by Search and Trending videos. |
| **🔎 Keyword (Search)**<br>`keyword` | Text | `viral` | Search keyword. Spaces are fine, e.g. funny cats. |
| **🔗 URL (Hashtag, User, Sound, Comments)**<br>`url` | Text |  | TikTok URL matching the type you picked, e.g. https://www.tiktok.com/tag/viral, https://www.tiktok.com/@nike or https://www.tiktok.com/music/Love-You-So-6728562975734515713. For Comments, a video URL or ID. |
| **🔗 Video URLs or IDs (Videos)**<br>`urls` | List |  | One per line, e.g. https://www.tiktok.com/@seuamigopitbull/video/7137451371405561093 or 7137451371405561093. |
| **🆔 User ID (User, optional)**<br>`userId` | Text |  | Numeric TikTok user ID. If set, it is used instead of the URL. |
| **💯 Max results** (required)<br>`limit` | Number | `20` | The scraper stops once it has at least this many results, so you may get a few more. |
| **♾️ Scrape all results**<br>`isUnlimited` | Boolean | `false` | Scrape as many results as TikTok returns, ignoring the limit. Slower, because the scraper has to get past TikTok's captcha. |
| **Sort by (Search): 0 Relevance, 1 Most liked, 2 Most recent**<br>`sortType` | Number | `0` | 0 = Relevance, 1 = Most liked, 2 = Most recent. |
| **Publish date (Search)**<br>`publishTime` | Option | `All time` | Only videos published within this period. |
| **Custom map function**<br>`customMapFunction` | Text |  | JavaScript function that receives each result and returns the object to save. Use it to add, rename or remove fields. It is not meant for filtering: dropping items this way can get runs blocked. |
| **Proxy URL**<br>`proxyUrl` | Text |  | Optional. Use it when TikTok only shows content to visitors from a specific country (e.g. TREND for some regions, or region-restricted videos). Format: http://username:password@host:port (http, https, socks4 or socks5). Supported providers: Bright Data, Oxylabs, Decodo (Smartproxy), IPRoyal, Webshar |

## Output example

Each dataset item becomes one n8n item. A shortened example (the real items have more fields):

```json
{
  "aweme_info": {
    "added_sound_music_info": {},
    "ai_remix_info": {},
    "aigc_info": {},
    "anchors": null,
    "anchors_extras": "",
    "animated_image_info": {},
    "author": {},
    "author_enable_visual_search": true
  },
  "search_aweme_info": {
    "has_creation_intention": false
  }
}
```

## How it works

The node starts a run of the Actor with your parameters, waits for it to finish, and returns the
items of the run's dataset. If the run fails without producing any items, the node throws an error
with the run's status message (enable **Continue On Fail** to keep the workflow going).

## Changelog

- **0.1.1** (2026-12-31): fix the credential test, which called a non-existent Apify endpoint.
- **0.1.0** (2026-12-02): first release.

## Links

- [Actor on Apify Store](https://apify.com/novi/fast-tiktok-api?fpr=7hce1m)
- [Apify integration with n8n](https://docs.apify.com/platform/integrations/n8n)
- [Report an issue](https://apify.com/novi/fast-tiktok-api/issues)

## License

[MIT](LICENSE.md)
