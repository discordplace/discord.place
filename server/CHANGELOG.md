# Changelog

## [3.2.0](https://github.com/discordplace/discord.place/compare/server@v3.1.0...server@v3.2.0) (2026-12-29)


### Features

* **profiles:** make the default profile host configurable ([b47fa53](https://github.com/discordplace/discord.place/commit/b47fa53519d033ca58e966412ce2a699343019c2))
* **staging:** isolate environment, database and auth cookie ([a25bd3a](https://github.com/discordplace/discord.place/commit/a25bd3a0a9d42c35d5ff52f9430f915fef9f1e91))
* use popup window and postMessage for OAuth flow ([75ec4ca](https://github.com/discordplace/discord.place/commit/75ec4cabfde4ed4662099e1c97f7519fb851ffe6))


### Bug Fixes

* **client:** add Cross-Origin-Opener-Policy header and update state variable in OAuth callback ([d4b4578](https://github.com/discordplace/discord.place/commit/d4b457899dd9c0e285542d7910522f0b496cedfe))
* **server:** show the role in the remove reward reply ([996c052](https://github.com/discordplace/discord.place/commit/996c05206ab6b132adc6b3001df1b3b0acb9cc8f))

## [3.1.0](https://github.com/discordplace/discord.place/compare/server@v3.0.0...server@v3.1.0) (2026-11-01)


### Features

* add invite selector to new server flow ([3bb2c66](https://github.com/discordplace/discord.place/commit/3bb2c66731a8465d906fb7a402bc2b886bf8ea4c))
* add review replies ([4934962](https://github.com/discordplace/discord.place/commit/49349620744d69299fe439432716989b3726170f))
* centralize ports and deployment config ([920298e](https://github.com/discordplace/discord.place/commit/920298ea6e953ed48873d2636174b188427f71a6))
* new i18n approach and new loading page ([8330c0d](https://github.com/discordplace/discord.place/commit/8330c0d76706c5b555bdfe1ba4979204fb2a7ba6))
* remove dsc.wtf, dsc.baby. dsc.ink and add dsc.im as new link shortener hostname ([b61695a](https://github.com/discordplace/discord.place/commit/b61695a74331d9eb00cafaf25daf9e26ca5a8d38))
* **server:** add review page lookup and reviewer notifications ([8df1714](https://github.com/discordplace/discord.place/commit/8df171464a374b6b4b146cbd8dcc0e01ccd15acb))
* **server:** split deployment config into local overrides ([c28b718](https://github.com/discordplace/discord.place/commit/c28b718ecfa63771df872e0cc584d516b931d457))
* support doppler environment injection ([4679002](https://github.com/discordplace/discord.place/commit/467900206f78918dff8175ce695d89cde5199a3a))
* validate environment variables with zod ([388df05](https://github.com/discordplace/discord.place/commit/388df057f29c79a61bfd7ba20f4209d1eb21b19b))


### Bug Fixes

* **auth:** preserve query params in login redirect ([b867eca](https://github.com/discordplace/discord.place/commit/b867ecaddf96b27ec855c39336e9adb5962a2248))
* **eslint:** remove linebreak-style rule ([18bb98f](https://github.com/discordplace/discord.place/commit/18bb98f2a9a0fe647ca2e8c45de521be0ddeae15))
* ignore unavailable guilds in top servers ([65e89a3](https://github.com/discordplace/discord.place/commit/65e89a3165f74ba0e36f0dd6a964ba897107700b))
* prevent false DOWN reports in the status badge ([5d89bf6](https://github.com/discordplace/discord.place/commit/5d89bf61500350be3162cd7fd4408378f75dc0f9))
* resolve Sentry frontend issues and harden request errors ([eb5679f](https://github.com/discordplace/discord.place/commit/eb5679f61e19aa82382dffad101cc6da0c39d17a))
* **server:** allow users to reuse support servers across their own bots ([efc5b1e](https://github.com/discordplace/discord.place/commit/efc5b1e899d1bac2b0214bfb68d4360cd7fbe80f))
* **server:** avoid gateway rate limit on startup member fetch ([fffc708](https://github.com/discordplace/discord.place/commit/fffc708d54967c66fbf0a1b3fe3977d4ec5aa9bc))
* **server:** cache guild members on client startup ([2c9ecbe](https://github.com/discordplace/discord.place/commit/2c9ecbe507493821f28f4c56366d86cad3da0dae))
* **server:** correct config keys and env validation ([331da11](https://github.com/discordplace/discord.place/commit/331da11f8d0cae2f81158762cae8d85968b3320b))
* **server:** lowercase localized reminder command name ([2afcc1d](https://github.com/discordplace/discord.place/commit/2afcc1d03deed2ad573ad6dd8e6dc7b94926035d))
* **server:** only mark invites deleted on unknown invite ([122dacc](https://github.com/discordplace/discord.place/commit/122dacc92a86a480d779bbe41c87ded5acb8d245))
* **server:** validate invites via public lookup ([a9da6a6](https://github.com/discordplace/discord.place/commit/a9da6a659a94208f74b2c071d0c66d66fc702300))

## [3.0.0](https://github.com/discordplace/discord.place/compare/server@v2.1.0...server@v3.0.0) (2026-06-09)


### ⚠ BREAKING CHANGES

* upgrade Next.js to v16, Tailwind to v4, and overhaul UI/tooling ([#215](https://github.com/discordplace/discord.place/issues/215))

### Features

* upgrade Next.js to v16, Tailwind to v4, and overhaul UI/tooling ([#215](https://github.com/discordplace/discord.place/issues/215)) ([7f3ee50](https://github.com/discordplace/discord.place/commit/7f3ee50d936b44aff66f916a4d6ba2d1ee25ac03))


### Bug Fixes

* **server/sitemap:** add sitemap configuration and update blog fetching logic ([08e9f27](https://github.com/discordplace/discord.place/commit/08e9f277edf2952c52e0546a2212afb8b13b4d35))
* **server:** enhance API key revocation handling and update OpenAPI document ([8250780](https://github.com/discordplace/discord.place/commit/82507809b6615df4dc12158ec427950398b835ad))
* update local development ports in README, config files, and package.json ([34073da](https://github.com/discordplace/discord.place/commit/34073da7e385ae2ef5e56806239b4b853860233c))
* update pnpm-workspace.yaml to use onlyBuiltDependencies for sharp ([1bd39e4](https://github.com/discordplace/discord.place/commit/1bd39e48ae81c1b5447488ee9b50687c39aa9c12))

## [2.1.0](https://github.com/discordplace/discord.place/compare/server@v2.0.0...server@v2.1.0) (2026-05-21)


### Features

* add health check endpoints ([1c9c8c0](https://github.com/discordplace/discord.place/commit/1c9c8c09ca89ee37e5b2babeb3555c7558476600))
* **server/heartbeat:** move to Kener.ing and remove unused S3 bucket checks ([beef6c4](https://github.com/discordplace/discord.place/commit/beef6c498778410c6542d8d15bcd4ea6a6ba4eeb))


### Bug Fixes

* **server/bots:** add additional validation for decrypted API key ([78daefc](https://github.com/discordplace/discord.place/commit/78daefcc09cf0a1ba52851d5ce9045f11979ac9d))
* **server/routes:** remove unused response time tracking functionality ([f697d82](https://github.com/discordplace/discord.place/commit/f697d82766bd601e59a71f79044a5b51e9c33c38))
* **server:** remove check for bucket availability from startup options ([5bc07e8](https://github.com/discordplace/discord.place/commit/5bc07e8928acef385ec900fec99757993f11cde9))

## [2.0.0](https://github.com/discordplace/discord.place/compare/server@v1.18.0...server@v2.0.0) (2026-05-15)


### ⚠ BREAKING CHANGES

* **server/bots:** add missing API key validation logic in stats and voters routes

### Features

* **auth:** add sameSite attribute to cookie for improved security ([16b1257](https://github.com/discordplace/discord.place/commit/16b125736d89b687e4bcad1f3b0c235cdc93f20d))
* **server/bots:** add Force Refresh functionality for data synchronization ([d4ec1bc](https://github.com/discordplace/discord.place/commit/d4ec1bc0e0702521dbcc3ba05a3c1065b1c08549))
* **server/bots:** add key generator to rate limiter in bot get voters route ([30083e4](https://github.com/discordplace/discord.place/commit/30083e44571bad2f859699ab0b26c11c7c1c7d16))
* **server/bots:** enhance server count validation by allowing a difference based on actual count ([3b8d511](https://github.com/discordplace/discord.place/commit/3b8d511da1f592e7efdbdfd1d191518d29a50597))
* **server/bots:** implement API key revocation for spamming and enhance rate limiting ([384aab6](https://github.com/discordplace/discord.place/commit/384aab6db2255241ec23fc883439c79db2e57362))
* update custom hostnames ([d05b767](https://github.com/discordplace/discord.place/commit/d05b7673ed9ee1e7fd4c9d9c721b664f095fd3d1))


### Bug Fixes

* **server/bots:** add missing API key validation logic in stats and voters routes ([d516293](https://github.com/discordplace/discord.place/commit/d516293f85c44ca5abdcc04fa208805d16136744))
* **server/bots:** ensure API key validation occurs after authorization check ([ff6ad2e](https://github.com/discordplace/discord.place/commit/ff6ad2efd307c2425cc9abf5ee571fbd16caf835))
* **server/bots:** update bot data using updateOne instead of findOneAndUpdate ([8e44293](https://github.com/discordplace/discord.place/commit/8e442933997c2368aafb9fe3676f51a9cef72783))
* **server/reviews:** fix broken markdown in log messages ([baf18e4](https://github.com/discordplace/discord.place/commit/baf18e402e83f74de7b040cb6d9afaeea4654b08))

## [1.18.0](https://github.com/discordplace/discord.place/compare/server@v1.17.0...server@v1.18.0) (2026-04-01)


### Features

* **auth:** add sameSite attribute to cookie for improved security ([16b1257](https://github.com/discordplace/discord.place/commit/16b125736d89b687e4bcad1f3b0c235cdc93f20d))
* **server/bots:** add key generator to rate limiter in bot get voters route ([30083e4](https://github.com/discordplace/discord.place/commit/30083e44571bad2f859699ab0b26c11c7c1c7d16))
* **server/bots:** enhance server count validation by allowing a difference based on actual count ([3b8d511](https://github.com/discordplace/discord.place/commit/3b8d511da1f592e7efdbdfd1d191518d29a50597))
* **server/bots:** implement API key revocation for spamming and enhance rate limiting ([384aab6](https://github.com/discordplace/discord.place/commit/384aab6db2255241ec23fc883439c79db2e57362))
* **server/commands:** add ongoing verification check ([#208](https://github.com/discordplace/discord.place/issues/208)) ([245bb29](https://github.com/discordplace/discord.place/commit/245bb297bcbdfe21c4e2f3265d067ba935f3b993))


### Bug Fixes

* **server/bots:** ensure API key validation occurs after authorization check ([ff6ad2e](https://github.com/discordplace/discord.place/commit/ff6ad2efd307c2425cc9abf5ee571fbd16caf835))

## [1.18.0](https://github.com/discordplace/discord.place/compare/server@v1.17.0...server@v1.18.0) (2026-02-18)


### Features

* **server/commands:** add ongoing verification check ([#208](https://github.com/discordplace/discord.place/issues/208)) ([245bb29](https://github.com/discordplace/discord.place/commit/245bb297bcbdfe21c4e2f3265d067ba935f3b993))

## [1.17.0](https://github.com/discordplace/discord.place/compare/server@v1.16.3...server@v1.17.0) (2026-02-12)


### Features

* add docsUrl to configuration and update CORS to allow docsUrl origin ([4748c3a](https://github.com/discordplace/discord.place/commit/4748c3a8be018948340cd0273b2e7b2191435a40))
* add OpenAPI documentation ([#205](https://github.com/discordplace/discord.place/issues/205)) ([bf8e107](https://github.com/discordplace/discord.place/commit/bf8e10708f0a4a2d84ffdcf2c73c654f1865e7ae))
* **bots:** add average approval-time stats to new bot submission flow ([#207](https://github.com/discordplace/discord.place/issues/207)) ([16cddb1](https://github.com/discordplace/discord.place/commit/16cddb12a7b35c235793435c7f69c58814e78918))
* **bots:** remove approximate guild count functionality ([9a94d0c](https://github.com/discordplace/discord.place/commit/9a94d0c3b411e66af0710a24c3d45624f23fed66))
* **servers:** add NSFW channels reporting to requirement check card ([8307de2](https://github.com/discordplace/discord.place/commit/8307de22d78574d031c62fdaa1120fe9c99e891b))


### Bug Fixes

* format review content with line break ([604a990](https://github.com/discordplace/discord.place/commit/604a990a412de87a6da4c1193596b930c6c6d9fe))
* **server/permissions:** update bot permissions checks to only require "Create Guild Expressions" ([5108c2c](https://github.com/discordplace/discord.place/commit/5108c2c9bd55765b859c2e780e6cca383a148e2f))
* **server/requirementChecks:** correct NSFW channel check logic ([30ddd45](https://github.com/discordplace/discord.place/commit/30ddd456dcab214bb4cad011e1107ae017aaadff))

## [1.16.3](https://github.com/discordplace/discord.place/compare/server@v1.16.2...server@v1.16.3) (2025-08-26)


### Bug Fixes

* correct sound file handling in upload-to-guild route ([#203](https://github.com/discordplace/discord.place/issues/203)) ([2d52ab5](https://github.com/discordplace/discord.place/commit/2d52ab52d60145d63ba1f0adc9b65bfd48215ee0))

## [1.16.2](https://github.com/discordplace/discord.place/compare/server@v1.16.1...server@v1.16.2) (2025-08-26)


### Bug Fixes

* replace 'clientReady' event with 'ready' ([2449d2d](https://github.com/discordplace/discord.place/commit/2449d2df1c34749cfdf6477df47d913193db7342))

## [1.16.1](https://github.com/discordplace/discord.place/compare/server@v1.16.0...server@v1.16.1) (2025-08-25)


### Bug Fixes

* **config:** update guildInviteUrl ([4982fa0](https://github.com/discordplace/discord.place/commit/4982fa0b395a0a8d312d73415da18b5b43b1b078))
* update FetchTemplateDetails endpoint and add missing template details route ([7a1f8f9](https://github.com/discordplace/discord.place/commit/7a1f8f997da74a9cc02ff7f5fa27767c1ea65cbf))

## [1.16.0](https://github.com/discordplace/discord.place/compare/server@v1.15.0...server@v1.16.0) (2025-08-25)


### Features

* add new custom hostnames ([6dd1b73](https://github.com/discordplace/discord.place/commit/6dd1b736d0021157eddc43e07cda3e27929af3e9))
* add test flag to sendVoteWebhook function calls ([#193](https://github.com/discordplace/discord.place/issues/193)) ([82d94d9](https://github.com/discordplace/discord.place/commit/82d94d959c9af1923beadf5cb5a14ceb3a538578)), closes [#192](https://github.com/discordplace/discord.place/issues/192)
* display formatted prices for Tripled Votes and Standed Out buttons ([#190](https://github.com/discordplace/discord.place/issues/190)) ([3cb20ca](https://github.com/discordplace/discord.place/commit/3cb20cada052754bb7652b6fb2ab43bf940b5974))


### Bug Fixes

* **auth:** handle invalid callback response without sending error ([1bc98b5](https://github.com/discordplace/discord.place/commit/1bc98b5ec53db7c085720216e818985ced728e8a))
* refactor updateMonthlyVotes to improve document handling and data updates ([c5e509a](https://github.com/discordplace/discord.place/commit/c5e509a48302d5db371b712d88399f46a8ab4e64))
* remove logging from guildDelete event ([97eda53](https://github.com/discordplace/discord.place/commit/97eda534a1e892afc86fe4aef82caa50ecfb8413))
* **server:** change test flag to true in sendVoteWebhook function call ([186a402](https://github.com/discordplace/discord.place/commit/186a402f25ed0afd12f1a2b77be340ffaa87b3c3))
* update emoji log message to display only emoji ID instead of name ([6c21eaf](https://github.com/discordplace/discord.place/commit/6c21eaf62b918a9febbe67c8e951ce0a9b099532))
* update interaction reply handling for policy acceptance ([8d375fb](https://github.com/discordplace/discord.place/commit/8d375fbe88da5f31a8a025a09e2201388940b1a5))
* update log message and format for bot denial process ([eb72c37](https://github.com/discordplace/discord.place/commit/eb72c37c007028cdd2aa19f34104f33a8717df8e))
* update monthly votes saving schedule to run at the start of each month ([dd69600](https://github.com/discordplace/discord.place/commit/dd69600805678b3f12d8ee6812374ba16fd33ae8))
* update monthly votes saving schedule to trigger at 11:59 PM on the last day of the month ([7805cff](https://github.com/discordplace/discord.place/commit/7805cffaf565d03ef9eb71f180c9409bda7db85e))
* update Plan import path to correct schema location ([70c7c81](https://github.com/discordplace/discord.place/commit/70c7c81d3aae62f3862a2e3b9646c0a32b43547e))

## [1.15.0](https://github.com/discordplace/discord.place/compare/server@v1.14.0...server@v1.15.0) (2025-06-16)


### Features

* **client:** profiles social media links part redesign & new socials ([#188](https://github.com/discordplace/discord.place/issues/188)) ([555a160](https://github.com/discordplace/discord.place/commit/555a160856f7978cef166ef63a0766285bd7c4a1))
* conditionally initialize Sentry with new environment variable ([cfc9dfa](https://github.com/discordplace/discord.place/commit/cfc9dfa1a7c635eecfba3ce6c3064fa75f6d521b))
* **server/logging:** remove logging from auth callback and logout routes ([f5dfacf](https://github.com/discordplace/discord.place/commit/f5dfacff86f6dde3f0aad0809253349534c784c0))
* **server:** convert database backup related S3 environment variables optional ([0db3b3a](https://github.com/discordplace/discord.place/commit/0db3b3a0e3a766d6ef457b44da0527cffcd354d3))
* **server:** replace bot with webhook for portal channel messages ([#189](https://github.com/discordplace/discord.place/issues/189)) ([95c8782](https://github.com/discordplace/discord.place/commit/95c8782aef5e2a4e2426f3cbdb52ad7bd86d5245))
* update IpDetails schema to make some fields optional with default values ([5e87719](https://github.com/discordplace/discord.place/commit/5e877195732fc4924e7ef3e0c09f970ef2444bad))


### Bug Fixes

* add checks for undefined environment variables before sending heartbeats ([5346d1f](https://github.com/discordplace/discord.place/commit/5346d1f59e2b69a6e78a2c18136fa55cdb08c442))
* remove 'withResponse' parameter from followUp calls ([f25050b](https://github.com/discordplace/discord.place/commit/f25050b70be39f978a67342c54fe0b80513d8d86))
* remove format argument in iconURL parameters as format is not exists anymore ([887a235](https://github.com/discordplace/discord.place/commit/887a2351e3c2a09796209ce85c427fb8b4629ed7))
* **server:** make "when" option required for add premium command ([0024356](https://github.com/discordplace/discord.place/commit/002435683e8fb7aa0dde79071ec519cf3243f3d8))
* **server:** move S3 client initialization to upload function ([5c62bcc](https://github.com/discordplace/discord.place/commit/5c62bcc7dee3363ec198d0ee6ce80a6e2dd94a81))
* **server:** remove GITHUB_AUTO_DEPLOY_SECRET from example environment file ([80bcb71](https://github.com/discordplace/discord.place/commit/80bcb718f16a58273d6baebd79913f37280c4a45))
* update discord.js related parts to latest version ([52aae43](https://github.com/discordplace/discord.place/commit/52aae4373f605ab1bf90b38dcbdf8387c52d8dba))
* use CDN_URL environment variable instead of plain texts & config files ([52836bc](https://github.com/discordplace/discord.place/commit/52836bc0a56f7ebe6616972a1148702df024602e))

## [1.14.0](https://github.com/discordplace/discord.place/compare/server@v1.13.0...server@v1.14.0) (2025-05-01)


### Features

* add country codes to locale configuration ([0e2bf19](https://github.com/discordplace/discord.place/commit/0e2bf19cd254305cf002bbcc0c7df71de8724041))
* add more logs ([7b4199b](https://github.com/discordplace/discord.place/commit/7b4199b9f7497150309675bcae3bd0c7b2a2de5f))
* add new custom hostnames and remove old ones ([afea73a](https://github.com/discordplace/discord.place/commit/afea73a2d59d85deb1344942b600770311656e61))
* add new logs ([60c0094](https://github.com/discordplace/discord.place/commit/60c00944f0dabb270b3d9d42342cb41e6139920c))
* add new logs ([3651db2](https://github.com/discordplace/discord.place/commit/3651db295890f61a14d2407c9f9ebff95d788c2b))
* **authCallback:** return user ID instead of null after successful authentication ([0a6a05a](https://github.com/discordplace/discord.place/commit/0a6a05a3666e1324272416e874e22b91ba52bb4f))
* **eval:** update the eval command to get the message content in a smarter way ([7497a82](https://github.com/discordplace/discord.place/commit/7497a821db7e02bb11b3e04a6079924ef67a86dd))
* **ip-details:** implement function to fetch and cache IP details ([9cacc92](https://github.com/discordplace/discord.place/commit/9cacc9216b6bd97314691bdf741e386eb65dd949))
* **profiles:** add ip based view count increment ([d7a3134](https://github.com/discordplace/discord.place/commit/d7a3134eca1476794192823095d52d4bcae955e7))
* redesign theme cards ([8c90807](https://github.com/discordplace/discord.place/commit/8c908070d7751e6bdeb83a75454cbf4f21b3c94e))
* redesign theme cards and update server side logging ([#185](https://github.com/discordplace/discord.place/issues/185)) ([8c90807](https://github.com/discordplace/discord.place/commit/8c908070d7751e6bdeb83a75454cbf4f21b3c94e))
* remove Cloudflare integration and related IP blocking functionality ([31af96f](https://github.com/discordplace/discord.place/commit/31af96fb79ae48ce0de86565b146813af41579e1))
* **server:** add Sentry configuration ([9dd2512](https://github.com/discordplace/discord.place/commit/9dd25121212ef93b95fc55d4c4e7a00cc3bda3c1))


### Bug Fixes

* add bodyParser middleware for raw JSON handling to sync-translators route ([b467d45](https://github.com/discordplace/discord.place/commit/b467d4593bd4347ab8d3c292a25d0cb9963b5456))
* **authCallback:** use isNaN function to check if callback is failed ([ea81302](https://github.com/discordplace/discord.place/commit/ea81302695c169c06e8b3ca1f6cd96553493751e))
* correct deletion of expired blocked IPs ([0f8576a](https://github.com/discordplace/discord.place/commit/0f8576af42e7dcf6ddafdb92372a66c6448bc155))
* correct URL for viewing guild in incrementVote function ([58d539b](https://github.com/discordplace/discord.place/commit/58d539ba362a885a48746a5268ab80f8da2c6b9d))
* **emojis:** reduce file size limit for uploads to 256KB ([8564889](https://github.com/discordplace/discord.place/commit/85648890643aeb0e2f32643bda90ac6418a9d6f8))
* enhance body parsing for specific webhook routes ([a3467cc](https://github.com/discordplace/discord.place/commit/a3467ccd4632b44529998f0bc8fb2bbdb43e9e34))
* **eval:** correct formatting of truncated output message in evaluate function ([7cc0634](https://github.com/discordplace/discord.place/commit/7cc0634bd5b7f3e1c120c5263eb0fc6f3bb4efed))
* exclude 'en' from unsupported Discord locales warning ([93555b9](https://github.com/discordplace/discord.place/commit/93555b9852e9a39344dc1241249026a51cc2326f))
* **getIpDetails:** refine cached IP details query to exclude unnecessary fields ([c617c61](https://github.com/discordplace/discord.place/commit/c617c611b4df652c51a7c99a3f2b2319827b9ccf))
* **getIpDetails:** return IP details along with the IP address in the response ([275e9e3](https://github.com/discordplace/discord.place/commit/275e9e30e4b3cb5d79e31416ab88893914e3fb40))
* improve handling of guild data in sendWebhookLog function ([419867f](https://github.com/discordplace/discord.place/commit/419867f540e722946486efcbdb2708affa034da0))
* improve signature validation and error handling ([052114b](https://github.com/discordplace/discord.place/commit/052114bed3e2791de3dcd656293d5306e4f56f04))
* **logging:** log user login details in the auth callback instead of initial login route ([ca0173c](https://github.com/discordplace/discord.place/commit/ca0173ced03ee4b2337420036825de4810cfc0d2))
* **middleware:** remove blockSimultaneousRequests middleware ([e87418c](https://github.com/discordplace/discord.place/commit/e87418c8893790eef1ff8dc02fc23c4e9f320323))
* **ping:** remove extraneous character in response content ([cba25e8](https://github.com/discordplace/discord.place/commit/cba25e8fa36a0b77aa784d1482ad08bf9c163356))
* remove unused body-parser middleware from webhook and sync-translators routes ([42a493a](https://github.com/discordplace/discord.place/commit/42a493a2606c06d94f12dc12828b1250e93a795b))
* **sendLog:** change environment check from development to production for IP details fetching ([a17ce24](https://github.com/discordplace/discord.place/commit/a17ce24cc39dc824c519a6a6a65b4db4f446b7a7))
* **sendLog:** reverse log IDs for sound liked & unliked log message ([6d8a176](https://github.com/discordplace/discord.place/commit/6d8a17600df6a29e30a74db0fcfe5d5573aa0e70))
* **sendLog:** update reminder date calculation ([f137bfe](https://github.com/discordplace/discord.place/commit/f137bfe7007f4613c9f5f6ad3064cc160f3ccb4b))
* **server:** correct method check for body-parser middleware ([7905954](https://github.com/discordplace/discord.place/commit/7905954f7973b1fa39575109d5b2eb29262a3153))
* **stats:** remove user information from bot stats logging ([0ab0b4e](https://github.com/discordplace/discord.place/commit/0ab0b4ec7e163259d8214dc5069a30ed4b1cb7ac))
* update deprecated setDMPermission usage ([0aea64c](https://github.com/discordplace/discord.place/commit/0aea64c7063ee78092713dd21ee9e4863d453916))
* update webhook URL check in incrementVote function ([61b5999](https://github.com/discordplace/discord.place/commit/61b599988b23bf1cc3e86ac31a124fe342078192))
* use correct formatting to include line break ([7133735](https://github.com/discordplace/discord.place/commit/7133735ca94cab5e6f1a56a7a5afb2aac249de2f))
* use integer validation for packIndex and remove redundant checks in upload-to-guild route ([60c9f4b](https://github.com/discordplace/discord.place/commit/60c9f4b134b31be2352dc02d36193c6a960ada5f))
* **vote:** increase button interaction collector timeout to 60 seconds ([a3b03b0](https://github.com/discordplace/discord.place/commit/a3b03b015ccb65850a6e60e054d550a9b470632e))
* **webhook:** enhance error handling for webhook response status ([9296841](https://github.com/discordplace/discord.place/commit/929684121fe02e119655dc8ffb7b9b4b0e93ab00))
* **webhook:** improve error handling for empty responses in sendVoteWebhook ([6b191c5](https://github.com/discordplace/discord.place/commit/6b191c53d5d964aedb5252d16e37c0bcd95f7e43))
* **webhook:** simplify signature validation logic ([9fc7378](https://github.com/discordplace/discord.place/commit/9fc73780a815545938e8e142bab84847cb669e42))
* **webhook:** use bodyBuffer for HMAC digest calculation ([209bfbe](https://github.com/discordplace/discord.place/commit/209bfbe7fb4b548ec5fed8b300b8678ad09c4426))

## [1.13.0](https://github.com/discordplace/discord.place/compare/server@v1.12.1...server@v1.13.0) (2025-03-18)


### Features

* add build and deploy workflow for client, server, and docs ([#91](https://github.com/discordplace/discord.place/issues/91)) ([74e68c4](https://github.com/discordplace/discord.place/commit/74e68c410d905a6f5ab08625eab9737adc56a477))
* Add initial configuration for commit linting and husky, update license format ([551f0a5](https://github.com/discordplace/discord.place/commit/551f0a5256b924ce2d6baed9bd475db11d1cacb6))
* add most voted badge to bot/server cards based on monthly votes ([#155](https://github.com/discordplace/discord.place/issues/155)) ([8b7f12e](https://github.com/discordplace/discord.place/commit/8b7f12e31e68f3fd4e131d5f3e25bb5379f59abd))
* **auth:** enhance applications entitlements scope handling and error messaging ([0e2d09e](https://github.com/discordplace/discord.place/commit/0e2d09e5f5f1f8a9609d20b8f47515325a37a81b))
* **auth:** enhance JWT payload with nbf and jti claims, and add clock tolerance to verification ([3b56d4d](https://github.com/discordplace/discord.place/commit/3b56d4d353ae25fc561ea4354859151ecafc2860))
* **bots:** add owner check when adding new bots ([#164](https://github.com/discordplace/discord.place/issues/164)) ([5406138](https://github.com/discordplace/discord.place/commit/54061388a9c7ad5232bb6f8b8604c7c5482ebf13))
* **config:** increase bot description max length to 8192 characters ([336d4e3](https://github.com/discordplace/discord.place/commit/336d4e3d50313a127a28289142821c4e13dd49ea))
* **dashboard/bot-denies:** add restore functionality for bot denies ([137f2db](https://github.com/discordplace/discord.place/commit/137f2dba5faccedf23e3616b4d00963c9c8e26b0))
* **dashboard:** use promise all for improved performance and add new counts to use in extra tab ([1d7da4d](https://github.com/discordplace/discord.place/commit/1d7da4d1e94f7e6f9c9d91266328d99daa7dd66f))
* **middlewares:** add 'cf-connecting-ip' to headers check for IP retrieval ([2c694b3](https://github.com/discordplace/discord.place/commit/2c694b37ec506a8bc3b5936d45ddb1e90ed5491a))
* **reviews:** implement actual pagination functionality ([#161](https://github.com/discordplace/discord.place/issues/161)) ([877e16c](https://github.com/discordplace/discord.place/commit/877e16cec5ee64d33003a6920f1919c2db33fe45))
* **routes/top-servers:** add is_listed field ([1b5127c](https://github.com/discordplace/discord.place/commit/1b5127c5e6c9169bbca76852104c7518bea1bba3))
* **server:** add custom morgan token for user identification in logs ([3a4da2d](https://github.com/discordplace/discord.place/commit/3a4da2ddcb917f3d01e26fa54af24014bffc8e97))
* **server:** add quarantine check for user login tokens ([a409afb](https://github.com/discordplace/discord.place/commit/a409afba5027b831b7c08d477476f4b9ae954dd0))
* **server:** customize morgan middleware for enhanced logging with user and IP details ([aa9f4b4](https://github.com/discordplace/discord.place/commit/aa9f4b4c2f5dd73adc8143714efa7a293014fab7))
* **server:** multiple proxy support ([#174](https://github.com/discordplace/discord.place/issues/174)) ([33d3eef](https://github.com/discordplace/discord.place/commit/33d3eef945c2e395a8049893ec7e3f54e98ff35b))
* **ServerSchema:** add totalVoters field to toPubliclySafe function ([65db2db](https://github.com/discordplace/discord.place/commit/65db2db03f5ee924f06a13c0b8c18f1098b95463))
* **server:** skip logging for OPTIONS requests in morgan middleware ([676a313](https://github.com/discordplace/discord.place/commit/676a313cfa8e9f43e6017348568462e88dffcadb))
* **Webhooks:** add language support for Discord webhooks ([#176](https://github.com/discordplace/discord.place/issues/176)) ([ba2a208](https://github.com/discordplace/discord.place/commit/ba2a20846c2c1bda39bb8f70de0687ae3e498cf1))
* **Webhooks:** add retry logic ([#177](https://github.com/discordplace/discord.place/issues/177)) ([66873ee](https://github.com/discordplace/discord.place/commit/66873ee83aaa7b4123e9a722fc6c3d498dbe8ff7))
* **Webhooks:** implement testing webhook button for bots and servers ([de28b64](https://github.com/discordplace/discord.place/commit/de28b64eff178dd699acfc7d058cc2c060425d38))
* **Webhooks:** support for Discord webhooks ([54a46a2](https://github.com/discordplace/discord.place/commit/54a46a227bdaea6cde82f1f57f50fd70f7e96dbd))


### Bug Fixes

* add WEBHOOKS_PROXY_SERVERS env check to whetever to use proxy agent or not ([c6b6bd3](https://github.com/discordplace/discord.place/commit/c6b6bd3e5e23bb1f8ed3217b09cad40e4b105c87))
* **auth:** correct JWT issued at timestamp to use seconds instead of milliseconds ([97a3078](https://github.com/discordplace/discord.place/commit/97a30784dae143b9c7c5a87cd094ad7c08017b59))
* **auth:** destructure access_token from getAccessToken response ([9e3339d](https://github.com/discordplace/discord.place/commit/9e3339d349e4f4edeb1f31a9ac67b99b79b1006e))
* **Authentication:** correctly pass custom options to clear cookie calls ([9e70be3](https://github.com/discordplace/discord.place/commit/9e70be39fa2cc57a2baabdde2610d1fc12cd2471))
* **Authentication:** delete token cookie on logout ([#123](https://github.com/discordplace/discord.place/issues/123)) ([9083f14](https://github.com/discordplace/discord.place/commit/9083f14e90a45b9d5240d92feb353c330dfad5ed))
* **Authentication:** log error when token verification fails ([#122](https://github.com/discordplace/discord.place/issues/122)) ([b7c0fa0](https://github.com/discordplace/discord.place/commit/b7c0fa000c89223a04e6d3aef0fa5bd06d0ea1c8))
* **auth:** update JWT handling to use user ID as subject and remove id from token payload ([b3704f1](https://github.com/discordplace/discord.place/commit/b3704f1b403a3274208450df6c30a73ee4d1578f))
* **auth:** validate JWT format and ensure correct user ID extraction ([74b381b](https://github.com/discordplace/discord.place/commit/74b381b72d5663e81a333fff2c4e735c4a60d6fe))
* **blockedIp:** fix IP deletion logic ([a5d52db](https://github.com/discordplace/discord.place/commit/a5d52dbe83e3acb84cccec3d4cda55ee18da9f02))
* **blockedIp:** update import path for BlockedIp schema ([3cd8891](https://github.com/discordplace/discord.place/commit/3cd8891aed69bd61aaff473592cdf88930371a0f))
* **bot-denies/restore:** use publisher information instead of bot owner for embed author ([0dd41a7](https://github.com/discordplace/discord.place/commit/0dd41a75f407321aaab63986697012f4e5595c60))
* **bots:** update error handling for unauthorized bot ownership check ([1ec2fa2](https://github.com/discordplace/discord.place/commit/1ec2fa23c5d1b57ed2bf04b881e2d830a0da7523))
* change request logic for client's server-side requests ([#172](https://github.com/discordplace/discord.place/issues/172)) ([0b447eb](https://github.com/discordplace/discord.place/commit/0b447eb67ed97c55e79d0e298cc5e51eddf2d1f0))
* **client:** add server_count to updateBotStats function ([79bf4d1](https://github.com/discordplace/discord.place/commit/79bf4d1bc08f28a30a2d5f9eff173cca6a66bcc0))
* **client:** ensure client is ready before updating activity ([#171](https://github.com/discordplace/discord.place/issues/171)) ([da2144f](https://github.com/discordplace/discord.place/commit/da2144f3cb24cd54667c39701788dea331048208))
* **client:** remove redundant IP deletion logic for expired blocked IPs ([b794e1f](https://github.com/discordplace/discord.place/commit/b794e1f92fbab9ae26ce12ff66f47e8271b004ee))
* **commands/ping:** correct formatting of server response time ([762ef91](https://github.com/discordplace/discord.place/commit/762ef915755558d9e35517cd925ad9620c69d331))
* **commands/ping:** refactor to use getServerResponseTime utility ([#179](https://github.com/discordplace/discord.place/issues/179)) ([ce7878a](https://github.com/discordplace/discord.place/commit/ce7878aec873104d03355a43ed296b66a2693b46))
* **config:** increase bot description max length to 4096 characters ([e35408e](https://github.com/discordplace/discord.place/commit/e35408e32da036026be868b17e9b469d2955f9f2)), closes [#152](https://github.com/discordplace/discord.place/issues/152)
* correct user ID for most voted user in database, add is_most_vot… ([#154](https://github.com/discordplace/discord.place/issues/154)) ([e2e7165](https://github.com/discordplace/discord.place/commit/e2e7165bf1ddad3d590e4163d3d148142a8858cf))
* correct user ID for most voted user in database, add is_most_voted field ([e2e7165](https://github.com/discordplace/discord.place/commit/e2e7165bf1ddad3d590e4163d3d148142a8858cf))
* **dependencies:** move axios-retry from root to server folder ([68e8590](https://github.com/discordplace/discord.place/commit/68e859031721fcefa780bd2903d6c77f4f2d87e8))
* **guildDelete:** correct Promise.all syntax for deleting reviews and rewards ([d35b890](https://github.com/discordplace/discord.place/commit/d35b890f4c920a6cc260af2b853b90d622337494))
* improve proxy server format validation in getProxyAgent function ([41d9745](https://github.com/discordplace/discord.place/commit/41d9745868a6f61a6fad4caee3f75a868ad05f33))
* **reminders:** add is_manually_deleted boolean to prevent sending message when deleting reminders ([d9f4e1c](https://github.com/discordplace/discord.place/commit/d9f4e1c9161e72698ff7ec0726049cb4612d4fd1))
* remove dsc.wtf from custom hostnames in client and server configurations ([9036170](https://github.com/discordplace/discord.place/commit/90361700c8ce0d8d25f7952e0c53575ffd9105ae))
* remove redundant permission from config ([#93](https://github.com/discordplace/discord.place/issues/93)) ([11e57cc](https://github.com/discordplace/discord.place/commit/11e57cce31dc9024b627e792272c3f4bd4b543a6))
* **sendVoteWebhook:** also add record for 2xx records ([123442b](https://github.com/discordplace/discord.place/commit/123442bb3f5a5ab1f30bf963a064c36fb4ca50c6))
* **server/languages:** remove Azerbaijani language as it not supported by Discord ([7ef1a90](https://github.com/discordplace/discord.place/commit/7ef1a90c1b976808cd4545203d56c80d3d41504f))
* **server:** correct formatting of user and member details in logging output ([52c3544](https://github.com/discordplace/discord.place/commit/52c3544d02200d14e9add7fa7267e7a58f9b7e2f))
* **server:** correct user ID reference in quarantine check for login tokens ([6d8803a](https://github.com/discordplace/discord.place/commit/6d8803a9198b2e879b6dbe22708f0969bd916163))
* **servers:** update monthly votes logic to slice last six entries ([0c4d220](https://github.com/discordplace/discord.place/commit/0c4d220044068069197616b55a7dd17454f1e44f))
* update API URLs to use the new domain structure ([79f4898](https://github.com/discordplace/discord.place/commit/79f489826db8bd3b1bb5fb2dadba75fcd45a7877))
* update message content to include theme denial reason correctly ([23678be](https://github.com/discordplace/discord.place/commit/23678be4c77bf043157f1717e5e42fbbb1b54437))
* update mongoose and related dependencies to latest versions ([5b4bff8](https://github.com/discordplace/discord.place/commit/5b4bff8fa2d81ad2917793d54dbfdcbc7ac08651))
* use verified field instead of approved field for bot document filtering in dashboard route ([affcabf](https://github.com/discordplace/discord.place/commit/affcabfe5f3e9278b60773ee2137d5507eecf97f))
* **vote/humanVerification:** simplify human verification logic ([4c1fec6](https://github.com/discordplace/discord.place/commit/4c1fec6cf60c7a46919f19283f6d88916f0d697d))
* **vote:** make sure human verification collector logic to properly handle success and failure cases ([9bf7a54](https://github.com/discordplace/discord.place/commit/9bf7a542898444b5af4890a06d68c6a90ed6bb77))

## [1.12.1](https://github.com/discordplace/discord.place/compare/server@v1.12.0...server@v1.12.1) (2025-03-18)


### Bug Fixes

* **commands/ping:** correct formatting of server response time ([762ef91](https://github.com/discordplace/discord.place/commit/762ef915755558d9e35517cd925ad9620c69d331))
* **commands/ping:** refactor to use getServerResponseTime utility ([#179](https://github.com/discordplace/discord.place/issues/179)) ([ce7878a](https://github.com/discordplace/discord.place/commit/ce7878aec873104d03355a43ed296b66a2693b46))
* **dependencies:** move axios-retry from root to server folder ([68e8590](https://github.com/discordplace/discord.place/commit/68e859031721fcefa780bd2903d6c77f4f2d87e8))
* **sendVoteWebhook:** also add record for 2xx records ([123442b](https://github.com/discordplace/discord.place/commit/123442bb3f5a5ab1f30bf963a064c36fb4ca50c6))

## [1.12.0](https://github.com/discordplace/discord.place/compare/server@v1.11.0...server@v1.12.0) (2025-03-02)


### Features

* **Webhooks:** add language support for Discord webhooks ([#176](https://github.com/discordplace/discord.place/issues/176)) ([ba2a208](https://github.com/discordplace/discord.place/commit/ba2a20846c2c1bda39bb8f70de0687ae3e498cf1))
* **Webhooks:** add retry logic ([#177](https://github.com/discordplace/discord.place/issues/177)) ([66873ee](https://github.com/discordplace/discord.place/commit/66873ee83aaa7b4123e9a722fc6c3d498dbe8ff7))

## [1.11.0](https://github.com/discordplace/discord.place/compare/server@v1.10.1...server@v1.11.0) (2025-03-01)


### Features

* **server:** multiple proxy support ([#174](https://github.com/discordplace/discord.place/issues/174)) ([33d3eef](https://github.com/discordplace/discord.place/commit/33d3eef945c2e395a8049893ec7e3f54e98ff35b))
* **ServerSchema:** add totalVoters field to toPubliclySafe function ([65db2db](https://github.com/discordplace/discord.place/commit/65db2db03f5ee924f06a13c0b8c18f1098b95463))
* **server:** skip logging for OPTIONS requests in morgan middleware ([676a313](https://github.com/discordplace/discord.place/commit/676a313cfa8e9f43e6017348568462e88dffcadb))
* **Webhooks:** implement testing webhook button for bots and servers ([de28b64](https://github.com/discordplace/discord.place/commit/de28b64eff178dd699acfc7d058cc2c060425d38))
* **Webhooks:** support for Discord webhooks ([54a46a2](https://github.com/discordplace/discord.place/commit/54a46a227bdaea6cde82f1f57f50fd70f7e96dbd))


### Bug Fixes

* add WEBHOOKS_PROXY_SERVERS env check to whetever to use proxy agent or not ([c6b6bd3](https://github.com/discordplace/discord.place/commit/c6b6bd3e5e23bb1f8ed3217b09cad40e4b105c87))
* improve proxy server format validation in getProxyAgent function ([41d9745](https://github.com/discordplace/discord.place/commit/41d9745868a6f61a6fad4caee3f75a868ad05f33))
* remove dsc.wtf from custom hostnames in client and server configurations ([9036170](https://github.com/discordplace/discord.place/commit/90361700c8ce0d8d25f7952e0c53575ffd9105ae))

## [1.10.1](https://github.com/discordplace/discord.place/compare/server@v1.10.0...server@v1.10.1) (2025-02-24)


### Bug Fixes

* change request logic for client's server-side requests ([#172](https://github.com/discordplace/discord.place/issues/172)) ([0b447eb](https://github.com/discordplace/discord.place/commit/0b447eb67ed97c55e79d0e298cc5e51eddf2d1f0))
* **client:** add server_count to updateBotStats function ([79bf4d1](https://github.com/discordplace/discord.place/commit/79bf4d1bc08f28a30a2d5f9eff173cca6a66bcc0))
* **client:** ensure client is ready before updating activity ([#171](https://github.com/discordplace/discord.place/issues/171)) ([da2144f](https://github.com/discordplace/discord.place/commit/da2144f3cb24cd54667c39701788dea331048208))

## [1.10.0](https://github.com/discordplace/discord.place/compare/server@v1.9.0...server@v1.10.0) (2025-02-20)


### Features

* **middlewares:** add 'cf-connecting-ip' to headers check for IP retrieval ([2c694b3](https://github.com/discordplace/discord.place/commit/2c694b37ec506a8bc3b5936d45ddb1e90ed5491a))
* **server:** add custom morgan token for user identification in logs ([3a4da2d](https://github.com/discordplace/discord.place/commit/3a4da2ddcb917f3d01e26fa54af24014bffc8e97))
* **server:** customize morgan middleware for enhanced logging with user and IP details ([aa9f4b4](https://github.com/discordplace/discord.place/commit/aa9f4b4c2f5dd73adc8143714efa7a293014fab7))


### Bug Fixes

* **server/languages:** remove Azerbaijani language as it not supported by Discord ([7ef1a90](https://github.com/discordplace/discord.place/commit/7ef1a90c1b976808cd4545203d56c80d3d41504f))
* **server:** correct formatting of user and member details in logging output ([52c3544](https://github.com/discordplace/discord.place/commit/52c3544d02200d14e9add7fa7267e7a58f9b7e2f))
* update API URLs to use the new domain structure ([79f4898](https://github.com/discordplace/discord.place/commit/79f489826db8bd3b1bb5fb2dadba75fcd45a7877))

## [1.9.0](https://github.com/discordplace/discord.place/compare/server@v1.8.0...server@v1.9.0) (2025-02-17)


### Features

* **auth:** enhance applications entitlements scope handling and error messaging ([0e2d09e](https://github.com/discordplace/discord.place/commit/0e2d09e5f5f1f8a9609d20b8f47515325a37a81b))


### Bug Fixes

* **bots:** update error handling for unauthorized bot ownership check ([1ec2fa2](https://github.com/discordplace/discord.place/commit/1ec2fa23c5d1b57ed2bf04b881e2d830a0da7523))

## [1.8.0](https://github.com/discordplace/discord.place/compare/server@v1.7.0...server@v1.8.0) (2025-02-17)


### Features

* **bots:** add owner check when adding new bots ([#164](https://github.com/discordplace/discord.place/issues/164)) ([5406138](https://github.com/discordplace/discord.place/commit/54061388a9c7ad5232bb6f8b8604c7c5482ebf13))


### Bug Fixes

* **auth:** destructure access_token from getAccessToken response ([9e3339d](https://github.com/discordplace/discord.place/commit/9e3339d349e4f4edeb1f31a9ac67b99b79b1006e))

## [1.7.0](https://github.com/discordplace/discord.place/compare/server@v1.6.0...server@v1.7.0) (2025-02-04)


### Features

* **reviews:** implement actual pagination functionality ([#161](https://github.com/discordplace/discord.place/issues/161)) ([877e16c](https://github.com/discordplace/discord.place/commit/877e16cec5ee64d33003a6920f1919c2db33fe45))


### Bug Fixes

* **vote:** make sure human verification collector logic to properly handle success and failure cases ([9bf7a54](https://github.com/discordplace/discord.place/commit/9bf7a542898444b5af4890a06d68c6a90ed6bb77))

## [1.6.0](https://github.com/discordplace/discord.place/compare/server-v1.5.0...server@v1.6.0) (2025-02-04)


### Features

* add build and deploy workflow for client, server, and docs ([#91](https://github.com/discordplace/discord.place/issues/91)) ([74e68c4](https://github.com/discordplace/discord.place/commit/74e68c410d905a6f5ab08625eab9737adc56a477))
* Add initial configuration for commit linting and husky, update license format ([551f0a5](https://github.com/discordplace/discord.place/commit/551f0a5256b924ce2d6baed9bd475db11d1cacb6))
* add most voted badge to bot/server cards based on monthly votes ([#155](https://github.com/discordplace/discord.place/issues/155)) ([8b7f12e](https://github.com/discordplace/discord.place/commit/8b7f12e31e68f3fd4e131d5f3e25bb5379f59abd))
* **auth:** enhance JWT payload with nbf and jti claims, and add clock tolerance to verification ([3b56d4d](https://github.com/discordplace/discord.place/commit/3b56d4d353ae25fc561ea4354859151ecafc2860))
* **dashboard/bot-denies:** add restore functionality for bot denies ([137f2db](https://github.com/discordplace/discord.place/commit/137f2dba5faccedf23e3616b4d00963c9c8e26b0))
* **dashboard:** use promise all for improved performance and add new counts to use in extra tab ([1d7da4d](https://github.com/discordplace/discord.place/commit/1d7da4d1e94f7e6f9c9d91266328d99daa7dd66f))
* **routes/top-servers:** add is_listed field ([1b5127c](https://github.com/discordplace/discord.place/commit/1b5127c5e6c9169bbca76852104c7518bea1bba3))
* **server:** add quarantine check for user login tokens ([a409afb](https://github.com/discordplace/discord.place/commit/a409afba5027b831b7c08d477476f4b9ae954dd0))


### Bug Fixes

* **auth:** correct JWT issued at timestamp to use seconds instead of milliseconds ([97a3078](https://github.com/discordplace/discord.place/commit/97a30784dae143b9c7c5a87cd094ad7c08017b59))
* **Authentication:** correctly pass custom options to clear cookie calls ([9e70be3](https://github.com/discordplace/discord.place/commit/9e70be39fa2cc57a2baabdde2610d1fc12cd2471))
* **Authentication:** delete token cookie on logout ([#123](https://github.com/discordplace/discord.place/issues/123)) ([9083f14](https://github.com/discordplace/discord.place/commit/9083f14e90a45b9d5240d92feb353c330dfad5ed))
* **Authentication:** log error when token verification fails ([#122](https://github.com/discordplace/discord.place/issues/122)) ([b7c0fa0](https://github.com/discordplace/discord.place/commit/b7c0fa000c89223a04e6d3aef0fa5bd06d0ea1c8))
* **auth:** update JWT handling to use user ID as subject and remove id from token payload ([b3704f1](https://github.com/discordplace/discord.place/commit/b3704f1b403a3274208450df6c30a73ee4d1578f))
* **auth:** validate JWT format and ensure correct user ID extraction ([74b381b](https://github.com/discordplace/discord.place/commit/74b381b72d5663e81a333fff2c4e735c4a60d6fe))
* **blockedIp:** fix IP deletion logic ([a5d52db](https://github.com/discordplace/discord.place/commit/a5d52dbe83e3acb84cccec3d4cda55ee18da9f02))
* **blockedIp:** update import path for BlockedIp schema ([3cd8891](https://github.com/discordplace/discord.place/commit/3cd8891aed69bd61aaff473592cdf88930371a0f))
* **bot-denies/restore:** use publisher information instead of bot owner for embed author ([0dd41a7](https://github.com/discordplace/discord.place/commit/0dd41a75f407321aaab63986697012f4e5595c60))
* **client:** remove redundant IP deletion logic for expired blocked IPs ([b794e1f](https://github.com/discordplace/discord.place/commit/b794e1f92fbab9ae26ce12ff66f47e8271b004ee))
* **config:** increase bot description max length to 4096 characters ([e35408e](https://github.com/discordplace/discord.place/commit/e35408e32da036026be868b17e9b469d2955f9f2)), closes [#152](https://github.com/discordplace/discord.place/issues/152)
* correct user ID for most voted user in database, add is_most_vot… ([#154](https://github.com/discordplace/discord.place/issues/154)) ([e2e7165](https://github.com/discordplace/discord.place/commit/e2e7165bf1ddad3d590e4163d3d148142a8858cf))
* correct user ID for most voted user in database, add is_most_voted field ([e2e7165](https://github.com/discordplace/discord.place/commit/e2e7165bf1ddad3d590e4163d3d148142a8858cf))
* **guildDelete:** correct Promise.all syntax for deleting reviews and rewards ([d35b890](https://github.com/discordplace/discord.place/commit/d35b890f4c920a6cc260af2b853b90d622337494))
* **reminders:** add is_manually_deleted boolean to prevent sending message when deleting reminders ([d9f4e1c](https://github.com/discordplace/discord.place/commit/d9f4e1c9161e72698ff7ec0726049cb4612d4fd1))
* remove redundant permission from config ([#93](https://github.com/discordplace/discord.place/issues/93)) ([11e57cc](https://github.com/discordplace/discord.place/commit/11e57cce31dc9024b627e792272c3f4bd4b543a6))
* **server:** correct user ID reference in quarantine check for login tokens ([6d8803a](https://github.com/discordplace/discord.place/commit/6d8803a9198b2e879b6dbe22708f0969bd916163))
* **servers:** update monthly votes logic to slice last six entries ([0c4d220](https://github.com/discordplace/discord.place/commit/0c4d220044068069197616b55a7dd17454f1e44f))
* update message content to include theme denial reason correctly ([23678be](https://github.com/discordplace/discord.place/commit/23678be4c77bf043157f1717e5e42fbbb1b54437))
* update mongoose and related dependencies to latest versions ([5b4bff8](https://github.com/discordplace/discord.place/commit/5b4bff8fa2d81ad2917793d54dbfdcbc7ac08651))
* use verified field instead of approved field for bot document filtering in dashboard route ([affcabf](https://github.com/discordplace/discord.place/commit/affcabfe5f3e9278b60773ee2137d5507eecf97f))
* **vote/humanVerification:** simplify human verification logic ([4c1fec6](https://github.com/discordplace/discord.place/commit/4c1fec6cf60c7a46919f19283f6d88916f0d697d))

## [1.5.0](https://github.com/discordplace/discord.place/compare/server@v1.4.0...server@v1.5.0) (2025-01-14)


### Features

* **routes/top-servers:** add is_listed field ([1b5127c](https://github.com/discordplace/discord.place/commit/1b5127c5e6c9169bbca76852104c7518bea1bba3))
* **server:** add quarantine check for user login tokens ([a409afb](https://github.com/discordplace/discord.place/commit/a409afba5027b831b7c08d477476f4b9ae954dd0))


### Bug Fixes

* **reminders:** add is_manually_deleted boolean to prevent sending message when deleting reminders ([d9f4e1c](https://github.com/discordplace/discord.place/commit/d9f4e1c9161e72698ff7ec0726049cb4612d4fd1))
* **server:** correct user ID reference in quarantine check for login tokens ([6d8803a](https://github.com/discordplace/discord.place/commit/6d8803a9198b2e879b6dbe22708f0969bd916163))

## [1.4.0](https://github.com/discordplace/discord.place/compare/server@v1.3.0...server@v1.4.0) (2025-01-07)


### Features

* add most voted badge to bot/server cards based on monthly votes ([#155](https://github.com/discordplace/discord.place/issues/155)) ([8b7f12e](https://github.com/discordplace/discord.place/commit/8b7f12e31e68f3fd4e131d5f3e25bb5379f59abd))
* **dashboard/bot-denies:** add restore functionality for bot denies ([137f2db](https://github.com/discordplace/discord.place/commit/137f2dba5faccedf23e3616b4d00963c9c8e26b0))


### Bug Fixes

* **bot-denies/restore:** use publisher information instead of bot owner for embed author ([0dd41a7](https://github.com/discordplace/discord.place/commit/0dd41a75f407321aaab63986697012f4e5595c60))
* **config:** increase bot description max length to 4096 characters ([e35408e](https://github.com/discordplace/discord.place/commit/e35408e32da036026be868b17e9b469d2955f9f2)), closes [#152](https://github.com/discordplace/discord.place/issues/152)
* correct user ID for most voted user in database, add is_most_vot… ([#154](https://github.com/discordplace/discord.place/issues/154)) ([e2e7165](https://github.com/discordplace/discord.place/commit/e2e7165bf1ddad3d590e4163d3d148142a8858cf))
* correct user ID for most voted user in database, add is_most_voted field ([e2e7165](https://github.com/discordplace/discord.place/commit/e2e7165bf1ddad3d590e4163d3d148142a8858cf))

## [1.3.0](https://github.com/discordplace/discord.place/compare/server@v1.2.4...server@v1.3.0) (2024-12-21)


### Features

* **auth:** enhance JWT payload with nbf and jti claims, and add clock tolerance to verification ([3b56d4d](https://github.com/discordplace/discord.place/commit/3b56d4d353ae25fc561ea4354859151ecafc2860))
* **dashboard:** use promise all for improved performance and add new counts to use in extra tab ([1d7da4d](https://github.com/discordplace/discord.place/commit/1d7da4d1e94f7e6f9c9d91266328d99daa7dd66f))


### Bug Fixes

* **auth:** correct JWT issued at timestamp to use seconds instead of milliseconds ([97a3078](https://github.com/discordplace/discord.place/commit/97a30784dae143b9c7c5a87cd094ad7c08017b59))

## [1.2.4](https://github.com/discordplace/discord.place/compare/server@v1.2.3...server@v1.2.4) (2024-12-18)


### Bug Fixes

* **auth:** update JWT handling to use user ID as subject and remove id from token payload ([b3704f1](https://github.com/discordplace/discord.place/commit/b3704f1b403a3274208450df6c30a73ee4d1578f))
* **auth:** validate JWT format and ensure correct user ID extraction ([74b381b](https://github.com/discordplace/discord.place/commit/74b381b72d5663e81a333fff2c4e735c4a60d6fe))

## [1.2.3](https://github.com/discordplace/discord.place/compare/server@v1.2.2...server@v1.2.3) (2024-12-17)


### Bug Fixes

* update mongoose and related dependencies to latest versions ([5b4bff8](https://github.com/discordplace/discord.place/commit/5b4bff8fa2d81ad2917793d54dbfdcbc7ac08651))

## [1.2.2](https://github.com/discordplace/discord.place/compare/server@v1.2.1...server@v1.2.2) (2024-11-24)


### Bug Fixes

* update message content to include theme denial reason correctly ([23678be](https://github.com/discordplace/discord.place/commit/23678be4c77bf043157f1717e5e42fbbb1b54437))
* use verified field instead of approved field for bot document filtering in dashboard route ([affcabf](https://github.com/discordplace/discord.place/commit/affcabfe5f3e9278b60773ee2137d5507eecf97f))

## [1.2.1](https://github.com/discordplace/discord.place/compare/server@v1.2.0...server@v1.2.1) (2024-11-01)


### Bug Fixes

* **Authentication:** correctly pass custom options to clear cookie calls ([9e70be3](https://github.com/discordplace/discord.place/commit/9e70be39fa2cc57a2baabdde2610d1fc12cd2471))
* **Authentication:** delete token cookie on logout ([#123](https://github.com/discordplace/discord.place/issues/123)) ([9083f14](https://github.com/discordplace/discord.place/commit/9083f14e90a45b9d5240d92feb353c330dfad5ed))
* **Authentication:** log error when token verification fails ([#122](https://github.com/discordplace/discord.place/issues/122)) ([b7c0fa0](https://github.com/discordplace/discord.place/commit/b7c0fa000c89223a04e6d3aef0fa5bd06d0ea1c8))

## [1.2.0](https://github.com/discordplace/discord.place/compare/server@v1.1.0...server@v1.2.0) (2024-10-23)


### Features

* add build and deploy workflow for client, server, and docs ([#91](https://github.com/discordplace/discord.place/issues/91)) ([74e68c4](https://github.com/discordplace/discord.place/commit/74e68c410d905a6f5ab08625eab9737adc56a477))


### Bug Fixes

* remove redundant permission from config ([#93](https://github.com/discordplace/discord.place/issues/93)) ([11e57cc](https://github.com/discordplace/discord.place/commit/11e57cce31dc9024b627e792272c3f4bd4b543a6))

## [1.1.0](https://github.com/discordplace/discord.place/compare/server-v1.0.0...server@v1.1.0) (2024-10-22)


### Features

* Add initial configuration for commit linting and husky, update license format ([551f0a5](https://github.com/discordplace/discord.place/commit/551f0a5256b924ce2d6baed9bd475db11d1cacb6))
