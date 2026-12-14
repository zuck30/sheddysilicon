# app.md

a record of the short-drama app conversation: reelshort and flickreels. kept as it happened on 2026-12-07. quotes from the conversation are kept as written.

# 1. how it started

> I kept getting Instagram ads for the ReelShort app, and the content actually intrigued me. I got addicted to the drama and ended up downloading it. The catch is that you either pay for VIP or watch ads.

**reply.**

that's the reelshort funnel working exactly as designed: vertical cliffhanger clips as instagram ads → download → the next episode is gated behind VIP or ad-watching. classic short-drama monetization.

what's smart about it is that the ad isn't really an ad, it's a demo of the product's core loop. the clips are cut to show the exact beats that hook people: setup, humiliation/betrayal, a revenge or romance twist, cut right before the payoff. by the time you install, you've already consumed the first act, so the app just has to keep interrupting you at the right moments.

the monetization is the same trick in a different form: 1-2 minute episodes, every one ending on an unresolved hook, and the next one gated by a timer, ads, or coins. VIP removes the friction. the "watch ads instead" path isn't charity; it monetizes the people who won't subscribe and subsidizes the paid acquisition. and because these are cheap vertical productions with unknown actors, they can throw many series at the wall and scale only the ones that retain.

the addiction isn't the writing quality; it's the pacing. it's serialized tv compressed into a feed, with the cliffhanger doing the work a full episode used to do.

# 2. the sites

> Here is the site: https://www.reelshort.com/ (you can download the app there too). There is another one doing the same thing: https://www.flickreels.net/.

**reply.**

they're the same machine with different skins, and that's the point. reelshort is the bigger, more polished one, with shelves for new release, top, reel original, hidden identity, love at first sight, pregnancy & babies, plus an interactives shelf where the viewer makes choices. flickreels runs the same playbook: hot picks, 7-day star, all episodes. one go, find your gem, the same mafia / werewolf / rebirth / billionaire / substitute-bride taxonomy, the same multilingual app funnel.

the catalog is basically ad creative in bulk. they test dozens of series, watch which clips convert on meta and tiktok, then pour spend behind the winners. the website isn't the product; it's a storefront that pushes you to install the app, where billing, push notifications, and retention live.

neither is trying to win on taste. they optimize click-through, episode completion, and paywall conversion. the shelf names ("takedown", "plot twists", "female awakening") are written for the person who just watched a 30-second betrayal clip, not for a design award. it works because the loop is tighter than the production quality: hook, cliffhanger, coin gate, repeat.

the thing worth studying is the funnel, not the UI: the ad is the first episode, the site is the install cta, and the paywall lands exactly where the tension peaks.

# 3. are they ai?

> Those videos are AI-generated, right? They look like a kind of animation, but I know it is AI. The show that hooked me was The Mermaid's Tear. What is their design approach?

**reply.**

yes, and for this one it's official. reelshort's own faq calls *the mermaid's tear* "an ai-generated animated reelshort original production": 55 episodes, the first 15 free, then paid. it topped the paid microdrama charts for two weeks (about 56.6 million views in one week), so it's not a side experiment.

the look isn't hand-drawn animation. it's a generative pipeline: script → keyframes/storyboards → image-to-video → voice/dub → edit. that's why it reads as "kind of animation" but with the uncanny, slightly morphing motion. the ai does the fantasy heavy lifting (mermaid, sea goddess, magic) that would be expensive to shoot.

reelshort mixes both: real cast-and-crew dramas, and ai-generated animated originals. its faq labels every title yes/no, and by late 2026 most new releases were the ai kind.

the design grammar:
- vertical 9:16, face-first framing, close-ups; the phone is the screen
- 60-120 second episodes, three beats, cut on the cliffhanger
- archetypes and tropes: hidden identity, betrayal, revenge, mermaid / werewolf / ceo / mafia
- high-contrast, saturated fantasy palettes; costumes do the character work
- dubbed voices and subtitles, localized titles, many languages
- first ~15 episodes free, then coins / vip / ads

the ads are their own ai layer: synthetic scenes, synthetic voiceovers, recut from the show or invented for the ad. the ad you saw can be more ai than the episode it is selling.

note: app.md is kept local only (gitignored). app.html is a local snapshot for reading; neither is pushed.

# 4. how to make videos like that

> How would I make videos like that? Add the answer to app.md as well.

**reply.**

the practical version. the goal is not one clip; it's a repeatable season machine: 40-80 episodes, 60-120 seconds each, 9:16, with a cliffhanger at the end of every one.

## the pipeline

story → beat sheet → shot list → character/style bible → keyframes → image-to-video → voice/lipsync → edit/grade → sound → publish.

## 1. write the season first

- logline, main character, want, obstacle, secret.
- season arc in 3 acts; the big reveal lands around episode 30-40.
- each episode = 3 beats + a cut before the payoff.
- episode 1 hook in the first 3 seconds; episode 15 is the paywall cliffhanger.
- keep the cast small (3-6 characters), locations reusable (house, office, hospital, mansion, forest), and props simple.

episode template:

| time | beat |
|---|---|
| 0-5s | hook: the most humiliating or impossible image |
| 5-20s | setup: who wants what, who is blocking it |
| 20-60s | escalation: the lie, the betrayal, the reveal |
| 60-85s | reversal: the power shift |
| 85-95s | cliffhanger: cut before the answer |

## 2. build a character and style bible

- character sheet: front, 3/4, side, 3-4 expressions, 2 outfits, hands, full body.
- lock a look: animated 3D / anime / painterly. animated is easier to keep consistent than photoreal.
- palette: 4-6 colors; one LUT for the whole season.
- motion rules: slow push-ins, simple pans, reaction shots. no complex fight choreography in ai.
- train a small LoRA per main character (Flux/SDXL) or use reference-image conditioning (IP-Adapter/ControlNet) if you don't want to train.

## 3. keyframes

- one keyframe per shot; for control, a start frame and an end frame.
- tools: Flux, SDXL, Midjourney, Ideogram, Kling Image, Imagen.
- always generate 9:16; inpaint/outpaint if needed.
- prompt template: subject + action + framing + lens + lighting + style + palette + "same character as reference".
- avoid text in the image; add subtitles in the edit.

## 4. image-to-video

- use image-to-video, not text-to-video. the keyframe is the consistency anchor.
- generate 5-10 seconds per clip; stitch in the edit.
- simple camera moves; avoid fast hands, crowds, and complex physics.
- generate 3-5 takes per shot and keep the best.
- tools:
  - api: Kling, Runway Gen-4, Luma Ray, Hailuo/MiniMax, Google Veo, OpenAI Sora, Pika.
  - local/open: Wan 2.x, HunyuanVideo, LTX-Video, CogVideoX, Mochi, through ComfyUI.
- upscale (Topaz, Real-ESRGAN) and interpolate (RIFE/FILM) before editing.

## 5. voice, lips, sound

- tts: ElevenLabs, MiniMax, Fish Audio, OpenAI TTS.
- lipsync: Hedra, Sync.so, HeyGen, LatentSync, Wav2Lip.
- music: Suno/Udio; sfx: ElevenLabs SFX, Freesound.
- dub/localize later: same script, new voices, same episode cuts.

## 6. edit

- DaVinci Resolve, CapCut, or Premiere; 9:16 timeline.
- cut every 1.5-3 seconds in dialogue scenes; hold only on reveals.
- subtitles burned in; large, high contrast.
- sound design does more for "production value" than resolution.
- export H.264, 1080×1920, loudness normalized.

## 7. consistency system

- same LoRA + reference sheet + seed family for each character.
- same style prompt + LUT for every shot.
- continuity board: costume, injuries, props, locations, time of day.
- hide ai limits with shot/reverse shot, reaction cuts, inserts (phone screen, hand, door), and voice-over.
- keep a "bible" file next to the shot list; update it every episode.

## 8. automate the boring parts

- shot list as JSON/CSV: shot id, episode, duration, prompt, start/end frame, camera move, dialogue, character.
- script: keyframe api → video api → tts → lipsync → download → ffmpeg concat.
- local: ComfyUI graph (Flux → Wan I2V → RIFE → upscale) + ffmpeg.
- generate subtitles with Whisper, then fix names manually.
- queue with retries; log cost per shot.

## 9. cost and time

- pilot first: 3 episodes, measure cost per finished minute.
- api costs vary; a season is thousands of clips. budget for retries (3-5× the final cut).
- editing and sound are the real time sink; ai only removes the shoot.
- local GPU is cheaper per clip but slower and needs tuning.

## 10. publish and monetize

- same model as the apps: ~15 free episodes, then coins/VIP or rewarded ads.
- the ad is the best 30-60s cliffhanger, not a trailer.
- localize title, poster, and subtitles; the same cut can run in many markets.
- disclose ai-generated content and follow platform policy; don't clone real voices or likeness.

## shot list example (90s episode)

| # | sec | framing | action | audio |
|---|---|---|---|---|
| 1 | 0-4 | close | freya dragged into the wedding hall, soaked | gasps, music hit |
| 2 | 4-12 | wide | anderson looks away; chloe smirks | vows under whispers |
| 3 | 12-25 | medium | freya begs; anderson denies her | "who are you?" |
| 4 | 25-40 | close | ring smashed; she stops crying | glass crack |
| 5 | 40-55 | low angle | freya stands, eyes turn silver | riser |
| 6 | 55-70 | wide | room freezes; water rises | silence + drone |
| 7 | 70-85 | close | she whispers the threat | whisper |
| 8 | 85-90 | cut to black | smash cut | sting |

## starter stacks

- fastest: Flux/Midjourney keyframes + Kling or Runway + ElevenLabs + Hedra + CapCut.
- local/open: ComfyUI + Flux + Wan 2.x + RIFE + LatentSync + DaVinci.
- cheapest pilot: Kling + ElevenLabs + CapCut, 5 episodes, one location, two characters.

## 48-hour pilot

1. day 1 morning: logline, 5-episode beat sheet, character sheet.
2. day 1 afternoon: style tests, 10 keyframes, pick the model.
3. day 2: render episode 1 shots, voice, lipsync, edit.
4. review: does the first 5 seconds work without sound? if not, fix the hook before scaling.

## pitfalls

- text-to-video for characters: faces drift. use keyframes + I2V.
- too many characters/locations: consistency breaks. keep it small.
- photoreal: uncanny. stylized animation hides artifacts.
- long clips: more drift. 5-10s and cut.
- no sound design: feels cheap even with good images.
- skipping the hook: the ad and episode 1 live or die in 3 seconds.

# 5. the money

> How much revenue do they generate, and what does it cost to run?

**reply.**

reelshort is the only one with credible public numbers, because its parent (crazy maple studio / col group) and media partners asia report them. flickreels does not publish, so everything there is a third-party estimate with a wide band.

## reelshort

| year | revenue | profit |
|---|---|---|
| 2023 | $97m | n/a |
| 2024 | $400m | n/a |
| 2025 | $785m | net loss ~$12m |
| 2026e | $1.05b | ebitda $63m, net ~$40m |
| 2027e | $1.4b | n/a |
| 2028e | $1.7b | ebitda $306m, net $225m |

- ~29% of the ex-china microdrama market; dramaBox 21%, dramaWave 13%.
- q1 2026 in-app purchases ~$140m (sensor tower).
- 286m+ downloads, ~70m monthly users.
- 2025 was growth at a loss; 2026 is the first year of real profit.

## where the money goes (2025)

- marketing / user acquisition: ~55% of revenue (~$430m).
- app store fees: up to 30% of iap.
- production, staff, dubbing, localization, overhead.
- result: ~$785m in, ~$797m out, ~$12m net loss.
- 2026: marketing falls under 50%, ebitda ~6%, net ~4%.
- 2028: marketing ~44%, net ~13%.

the point: it is a paid-acquisition machine, not a content-margin business. the shows are the ad creative.

## flickreels

- no official revenue. third-party estimates are noisy:
  - sensor tower: ~$4m/month (one market/slice).
  - appgazers: ~$5-33m/month ios + ~$1-6.5m/month google play (80% bands).
  - apptrendkit: ~$25m/month app store.
- rough read: $100m-$300m/year gross, still an order of magnitude smaller than reelshort.
- treat the numbers as estimates, not reported financials.

## cost to make

| path | per episode | per title / season |
|---|---|---|
| traditional live-action | rmb 50k-100k (~$7k-$14k); premium rmb 500k-3m (~$70k-$420k) | rmb 500k-1.5m (~$70k-$210k) |
| ai | ≤rmb 5k (~$700) | rmb 100k-300k (~$14k-$42k) |
| ai per minute | rmb 1k-1.5k (~$140-$210) | n/a |

- documented solo case: rmb 2,900 (~$400) for 35 episodes / 42 minutes (~$10/minute).
- ai cuts production ~90% and timeline from 15-30 days to 1-7 days.
- but marketing is the real cost: 70-90% of revenue in china; app stores 30%; ~90% of ai short-drama companies lose money; hit rate 0.1-0.16% for ai vs 5-10% live-action.

## so what

- a 60 × 90s season is ~90 minutes. generation at $10-$200/minute is $900-$18k; plus voice, music, edit, labor. a rough pilot can be $1k-$5k; a polished season $15k-$50k.
- reelshort shows the ceiling: ~$1b revenue, but only ~4% net margin in the first profit year.
- making the video is cheap. making people watch is the expensive part.

# 6. if it has to be done in Tanzania

> If this had to be done in Tanzania, how would it work?

**reply.**

the reelshort playbook does not transplant 1:1. tanzania is android-first, mobile-money-first, data-sensitive, and has a much lower arpu. the shape that works is: swahili micro-drama + a cheap android/pwa app + mobile-money unlocks + telco bundles + whatsapp/tiktok distribution.

## the content

- swahili first, english second. swahili also travels: kenya, uganda, rwanda, burundi, drc, malawi, zambia.
- localize the tropes. werewolf/ceo/mafia become: majini/mizimu, inheritance and family property, the rich uncle from the city, the church/mosque, bongo music, football, the village vs dar.
- keep the 60-120s episode, 3 beats, cliffhanger. the pacing is universal; the texture is local.
- cast from the bongo movie and theatre pool. shoot in dar, arusha, mwanza, zanzibar. reuse locations.
- hybrid: live-action for dialogue and faces, ai for fantasy/vfx, posters, dubbing, and ad variants.

## the production

- pilot: 5 episodes, one location, 3-5 actors, 7-10 shooting days.
- season: 40-60 episodes, 10-15 shooting days, 3-6 locations.
- budget (rough, usd):
  - pilot: $2k-$6k (script, cast, crew, gear, locations, edit, sound, data, transport).
  - season: $10k-$30k live-action; $5k-$15k if you lean on ai and a small crew.
- ai tools are priced in usd and need foreign cards. options: a virtual dollar card, a reseller, or open-source models on rented gpus paid with a card/crypto.
- power and bandwidth are the real production risks: backup power, two isps or a 4g/5g router, shoot in 1080p but deliver 480p/720p.

## the app

- android first; a pwa is cheaper than a native app and avoids app-store billing.
- low bitrate, small apk/pwa, offline download for one or two episodes, data-saver mode.
- login with phone number, not email; otp via sms.
- app store billing is weak in tanzania: cards are rare, carrier billing is limited. use a web store + mobile money.
- payments: m-pesa, mixx by yas (tigo pesa), airtel money, halopesa; aggregators: clickspesa, selcom, azampay, pesapal.
- price in tzs, not usd: e.g. tzs 500-1,000 per unlock, tzs 2,000-5,000 weekly, tzs 10,000-20,000 season. test.
- reminders and receipts by sms/whatsapp; a ussd fallback for feature phones.

## the distribution

- tiktok, instagram reels, facebook, whatsapp status and groups. the ad is the first 30-45 seconds of the best episode.
- radio and tv are still huge: local stations, azam tv, startimes; a 30s spot + a presenter mention.
- influencers: bongo actors, comedians, musicians, radio hosts. give them a code and a revenue share.
- telco bundles: zero-rated video or a data bundle with vodacom, yas, airtel, halotel. this is the single biggest unlock for reach.
- community: whatsapp/telegram channel for episode drops, polls for the next plot, and referrals.

## the money

- arpu is low, so the model is volume + bundles + ads, not $10 subscriptions.
- revenue mix: mobile-money unlocks (60-80%), telco rev-share/bundles (10-20%), ads/sponsors (10-20%).
- local sponsors: azam, nmb, crdb, vodacom, yas, airtel, coca-cola, serengeti, kilimanjaro, radio stations.
- ad cpm is low; direct sponsorships and product placement pay better than admob.
- piracy is real: watermark, release weekly, keep the last 2 episodes paid, sell live/offline events.

## the legal

- register the business; tax (tra, vat), and digital-service rules.
- content classification with the tanzania film board; check tcra rules for online content.
- copyright: cosota for music/film; contracts with actors for likeness and voice; ai disclosure.
- data protection: pdpa 2022, register with the pdpc if you process personal data.
- payments: use a licensed aggregator; don't hold customer funds yourself unless licensed by the bank of tanzania.

## the 90-day pilot

1. weeks 1-2: pick one genre, write 10 episodes, cast 3 actors, lock one location.
2. weeks 3-4: shoot 5 episodes, edit, sound, subtitles.
3. week 5: build a pwa + mobile-money unlock; test tzs 500 vs tzs 1,000.
4. weeks 6-8: run tiktok/instagram ads with 3 cuts; post free episodes; collect whatsapp numbers.
5. weeks 9-12: measure cost per install, episode completion, conversion to paid, repeat unlock. kill or scale.

## what not to do

- don't copy werewolf/ceo/mafia literally; localize.
- don't price at us levels.
- don't rely on google play billing.
- don't ignore data cost and low-end android.
- don't skip contracts and likeness rights.
- don't spend on ads before the first 5 episodes retain.

## the honest read

- tanzania alone is a small arpu market; the real prize is swahili-speaking east africa.
- the content is cheap to make; distribution and payments are the moat.
- the telco partnership is the difference between a hobby and a business.

# 7. kotlin, react native, flutter, or pwa

> i was thinking a kotlin or react native app what do you think? and i was thinking of flutter too.

**reply.**

for a short-drama app in tanzania, the app is mostly a vertical video feed, episode list, paywall, mobile-money checkout, phone login, downloads and push. video playback is native in all four options. the real differences are app size, performance on low-end android, payments, and how fast you can ship.

| option | pros | cons |
|---|---|---|
| kotlin (native android) | best performance and smallest app; media3/exoplayer, offline downloads, background playback, workmanager; native intents for ussd/deep links, sms otp and mobile money; play store distribution; good on low-end devices | android only; ios needs a separate app later; slower if you are not already an android dev; more ui code |
| flutter | one codebase for android and ios; single ui layer, so it looks the same everywhere; good 60fps feel with impeller; small-ish apk once you tree-shake; video via video_player, better: media_kit or chewie wrapping exoplayer; dart is easy to pick up | dart is one more language, and your web/next skills do not carry over; video, background playback and downloads still need platform channels; bigger apk than pure kotlin; plugins for payments, sms and downloads are thinner; ios still needs a mac to build |
| react native | one codebase for android and ios; you already know react/next/typescript; fast ui iteration; large ecosystem; video still runs on native exoplayer | larger app size; native modules for payments, sms, background playback and downloads; can be slower on low-end android; expo go is not enough, use bare workflow or dev builds |
| pwa (next.js) | fastest to ship; one codebase for web and mobile web; no app-store fees; easy to share by link or whatsapp; you already know next.js; easy to change the paywall and content | weaker offline and downloads; push notifications are limited on ios; no play store presence; video caching and drm are harder; users may not trust a browser paywall; data usage |

## where flutter sits

flutter is the strongest "one app for both platforms" answer after react native, and in some ways better: one ui codebase instead of a bridge, predictable 60fps, and a single rendering path so android and ios look identical. for a video feed with a paywall, that consistency matters when you are shipping fast.

the costs are real for this product though. dart is not web, so the next.js/react skills you already have do not transfer. video playback, background playback, offline downloads and push all end up in platform channels or third-party plugins, which is the same native work you were trying to avoid. and the apk is bigger than a lean kotlin build, which matters on 2g and low-end android.

the honest ranking for your case:

- pwa: fastest, cheapest, best fit for testing content and paywall.
- kotlin: best android product once you know what you are selling.
- flutter: best if ios is coming soon and you want one team and one codebase.
- react native: fine if you want to stay in the javascript world.

## what i would do

start with the pwa. it fits the market: android-first, data-sensitive, mobile-money-first, and it avoids the 30% app-store cut while you are still testing content and pricing. use next.js, hls at 240p/360p/480p, phone-number login with sms otp, and a mobile-money checkout through clickspesa, selcom, azampay or pesapal.

if the content and paywall hold, wrap the pwa in a trusted web activity for the play store, or build a kotlin app for the retention features: offline downloads, push, background playback and native payment deep links. kotlin is the better long-term fit for a video-first android product in this market.

choose flutter if you want one app for android and ios from one codebase and you are fine writing dart. pick react native instead only if you want to stay in javascript and ios is a near-term requirement. for either, use native video playback, native modules for mobile money and sms, and test on a 2gb android go device before you commit.

the order:

1. pwa plus mobile money. prove the hook and the paywall.
2. kotlin app for android retention and the play store.
3. flutter or react native only if ios becomes worth it. a separate swift app is the other option.

do not start with a heavy native app before the content works. reelshort spends about 55% of revenue on acquisition; the app is the storefront, not the moat.

## decision

> i will start with pwa, then react native.

decided on 2026-12-08. this is the plan now, not a suggestion.

1. pwa first. next.js, phone-number login with sms otp, mobile-money checkout, hls at 240p/360p/480p. no app-store cut while the content and the paywall are still being tested. share it by link and whatsapp, and wrap it in a trusted web activity for the play store when it holds.
2. react native second. one codebase for android and ios, staying in react/next/typescript, video on native exoplayer, and native modules for mobile money, sms and background playback. this is where offline downloads, push and app-store presence come from.

kotlin and flutter stay on the shelf. they come back only if the pwa hits a real wall, or if react native turns out slower on a 2gb android go device than expected. the order is fixed: prove the hook and the paywall in the pwa first, then build the app for retention.

## how to make it fast on low-end devices

the react native step will use expo, and the real test device is a 2gb ram phone. if you are targeting markets where 2GB RAM phones are common, you can make a React Native app perform well by following a few strict practices:

- **Use the New Architecture & Hermes:** Ensure Hermes (the lightweight JS engine built for React Native) and the New Architecture (Fabric/TurboModules) are enabled. Hermes drastically reduces startup time and memory consumption. In Expo this is `newArchEnabled: true` in app.json, and Hermes is already the default engine.
- **Replace FlatList with FlashList:** Standard lists struggle with memory recycling on low-end phones. Shopify's @shopify/flash-list recycles views much more efficiently, keeping scrolling at a steady 60fps. It runs in Expo with no config plugin.
- **Optimize Images Aggressively:** Use a caching library like expo-image or react-native-fast-image, serve WebP formats, and ensure your backend resizes images before sending them to the phone. With Expo, expo-image is the default pick.
- **Keep Animations on the UI Thread:** Use react-native-reanimated instead of the built-in Animated API so animations don't stutter when the JavaScript thread gets busy. Reanimated already ships with Expo.
- **Enable ProGuard / R8 and App Bundles:** Shrink your Android build size and strip unused native code so the app takes up less memory on disk and in RAM. In EAS Build this is `enableProguardInReleaseBuilds: true`, and an AAB is what the Play Store takes anyway.

expo go is not enough for this. the moment payments, sms otp or background playback pull in a native module, use a development build (`npx expo prebuild` or an eas build), and test it on a 2gb android go device before trusting any of the numbers.

# 8. brand and logo

name: papo. chosen 2026-12-08. "papo hapo" means right here, right now, which is what the product sells. candidate tagline: "drama, papo hapo."

## reelshort's logo, sampled

the reference is reelshort's app icon, sampled from the 512px app store artwork on 2026-12-08. the mark is a bold white R with a play button cutout, on a diagonal gradient, with a small TV label in the corner.

| position on the icon | hex |
|---|---|
| top-left, pink | #e83ba7 |
| upper-left | #ee3590 |
| mid pink | #fa2c5d |
| center red, the most common color after white | #ff2641 |
| bottom-right, orange | #f97628 |
| lettermark | #ffffff |

the structure is: a hot gradient running pink to red to orange, one white letter you can read at 40px, and a small corner label. that is the category language.

## papo logo colors

same structure, papo's palette, so it reads as the same category without being a copy.

| element | value | use |
|---|---|---|
| gradient start, top-left | #ff9500 | amber, the light end |
| gradient mid | #ff5a1f | papo primary, the body of the icon |
| gradient end, bottom-right | #d93e00 | deep, the anchor |
| mark, the word papo or a single p | #ffffff | white on orange, same as reelshort's R |
| corner label, optional papo tag | #0b0b0f on #f59e0b | black on gold, gold is the paid and brand signal |
| mark on dark backgrounds | #f5f5f7 | app UI, player, share cards |

the gradient in one line:

```css
background: linear-gradient(135deg, #ff9500 0%, #ff5a1f 45%, #d93e00 100%);
```

the direction matches reelshort, top-left to bottom-right at 135deg, but where theirs ends in orange, papo's ends in deep red-orange and starts in gold, so at thumbnail size the two do not read as the same icon.

these are not a separate palette. the logo gradient is the brand palette: #ff9500, #ff5a1f and #d93e00 are the same three values as the brand's gradient partner, primary and pressed colors in plan.md. one palette, used in two places.

## the icon decision

the gradient icon is the choice for the store listing. it carries heat and looks like it belongs in the entertainment category. a black square with an orange mark reads more like a utility.

the black square with an orange papo mark is kept as the fallback for small and monochrome contexts: favicon, notification icon, and the android adaptive icon background.

# sources

- the mermaid's tear on reelshort: https://www.reelshort.com/movie/the-mermaid-s-tear-6ae05732c3f25f52170eb58b
- reelshort's ai faq and labelling, via shortdramadesk: https://shortdramadesk.com/blog/is-reelshort-ai-generated
- the hollywood reporter vertical index, via threads: https://www.threads.com/@hollywoodreporter/post/Dfz5anllLjP
- reelshort revenue and profit, media partners asia via variety: https://variety.com/2026/tv/news/reelshort-1-billion-revenue-profit-2026-mpa-1236828885/
- short-drama in-app purchases, sensor tower: https://sensortower.com/blog/state-of-short-drama-apps-2025
- ai short-drama costs, mankun law: https://mankunlaw.com/en/insights/ai-short-drama-cost-and-legal-risks
- ai short-drama cost table, jojo ventures: https://jojo.ventures/chinese-ai-short-dramas
- flickreels estimates, appgazers: https://appgazers.com/reports/apps/ios-6514312894
- tcra: https://www.tcra.go.tz/
- tanzania film board: https://www.filmboard.go.tz/
- cosota: https://www.cosota.go.tz/
- pdpc: https://www.pdpc.go.tz/
- clickspesa: https://clickpesa.com/
- selcom: https://selcom.net/
- azampay: https://azampay.co.tz/
- pesapal: https://www.pesapal.com/

# links

- reelshort: https://www.reelshort.com/
- flickreels: https://www.flickreels.net/
- the mermaid's tear: https://www.reelshort.com/movie/the-mermaid-s-tear-6ae05732c3f25f52170eb58b
