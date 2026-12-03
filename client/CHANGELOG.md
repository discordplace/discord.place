# Changelog

## [3.4.0](https://github.com/discordplace/discord.place/compare/client@v3.3.1...client@v3.4.0) (2026-12-03)


### Features

* **profiles:** make the default profile host configurable ([b47fa53](https://github.com/discordplace/discord.place/commit/b47fa53519d033ca58e966412ce2a699343019c2))
* **staging:** isolate environment, database and auth cookie ([a25bd3a](https://github.com/discordplace/discord.place/commit/a25bd3a0a9d42c35d5ff52f9430f915fef9f1e91))
* use popup window and postMessage for OAuth flow ([75ec4ca](https://github.com/discordplace/discord.place/commit/75ec4cabfde4ed4662099e1c97f7519fb851ffe6))


### Bug Fixes

* **client:** add Cross-Origin-Opener-Policy header and update state variable in OAuth callback ([d4b4578](https://github.com/discordplace/discord.place/commit/d4b457899dd9c0e285542d7910522f0b496cedfe))
* **client:** inline og images and deploy over tailnet ([8b2bab5](https://github.com/discordplace/discord.place/commit/8b2bab54a66c9ad756585991822cf9916636a3b6))
* **client:** load countdown synchronously ([43f937a](https://github.com/discordplace/discord.place/commit/43f937a1a82df85b7fd80f48e88e226010ff85ae))
* **client:** open login popups and refresh auth in place ([8d544e2](https://github.com/discordplace/discord.place/commit/8d544e26358a6911df900603f9e15b16ad14eab2))
* **client:** refresh router after successful OAuth flow ([dc38054](https://github.com/discordplace/discord.place/commit/dc38054c2d4bfa6d4a30317f4970c795df5f52bb))
* **client:** render countdown immediately in tooltips ([ef86c62](https://github.com/discordplace/discord.place/commit/ef86c62a1f1f112fe9e8d95fd813ce03512a23b9))
* **client:** show error message when no error code is provided ([7d5c55b](https://github.com/discordplace/discord.place/commit/7d5c55b631e701d2afcee7a06ea1274c8d14a1e6))

## [3.3.1](https://github.com/discordplace/discord.place/compare/client@v3.3.0...client@v3.3.1) (2026-11-01)


### Bug Fixes

* **client:** correct vote countdown showing 0h instead of 24h ([572ed07](https://github.com/discordplace/discord.place/commit/572ed0792e43a9a453396fa5cd07038aa9c1371d))

## [3.3.0](https://github.com/discordplace/discord.place/compare/client@v3.2.0...client@v3.3.0) (2026-11-01)


### Features

* add invite selector to new server flow ([3bb2c66](https://github.com/discordplace/discord.place/commit/3bb2c66731a8465d906fb7a402bc2b886bf8ea4c))
* add review replies ([4934962](https://github.com/discordplace/discord.place/commit/49349620744d69299fe439432716989b3726170f))
* centralize ports and deployment config ([920298e](https://github.com/discordplace/discord.place/commit/920298ea6e953ed48873d2636174b188427f71a6))
* change openreplay integration with sentry integration ([b431bef](https://github.com/discordplace/discord.place/commit/b431beff72cb54ee363477a63e541dcc4c45bd92))
* **client:** add country based locale detection via Cloudflare headers ([6c6a63c](https://github.com/discordplace/discord.place/commit/6c6a63c1e4d04c191280beec914e1dc984ae9027))
* **client:** add default avatars, review deep links, and queue sort reset ([d8791bd](https://github.com/discordplace/discord.place/commit/d8791bdd03aa603bb69d2a9cc0c41621b28bcb4c))
* **client:** add default cursor style for buttons ([908c8bb](https://github.com/discordplace/discord.place/commit/908c8bb46a13032369eea7a9a8ca529d035f9266))
* new i18n approach and new loading page ([8330c0d](https://github.com/discordplace/discord.place/commit/8330c0d76706c5b555bdfe1ba4979204fb2a7ba6))
* remove dsc.wtf, dsc.baby. dsc.ink and add dsc.im as new link shortener hostname ([b61695a](https://github.com/discordplace/discord.place/commit/b61695a74331d9eb00cafaf25daf9e26ca5a8d38))
* support doppler environment injection ([4679002](https://github.com/discordplace/discord.place/commit/467900206f78918dff8175ce695d89cde5199a3a))
* validate environment variables with zod ([388df05](https://github.com/discordplace/discord.place/commit/388df057f29c79a61bfd7ba20f4209d1eb21b19b))


### Bug Fixes

* **auth:** preserve query params in login redirect ([b867eca](https://github.com/discordplace/discord.place/commit/b867ecaddf96b27ec855c39336e9adb5962a2248))
* **client/dashboard:** localize missing toast messages and update logout process for better ux ([79d7e8a](https://github.com/discordplace/discord.place/commit/79d7e8aca3998bc6d1c6dbfea5051e4fa570175f))
* **client/footer:** set locale in localStorage after changing language ([111e803](https://github.com/discordplace/discord.place/commit/111e803882b1d5950afc5a53f4845379f10b09e8))
* **client:** add default postProcess option for i18n ([3f590bc](https://github.com/discordplace/discord.place/commit/3f590bc22882e15f6f088b2447b09451280f2cda))
* **client:** add fill mode both to smooth theme switch animation ([80e5e3b](https://github.com/discordplace/discord.place/commit/80e5e3b58695323cc0861d3a1f9aa14b0624c9c3))
* **client:** add missing localization keys ([108351d](https://github.com/discordplace/discord.place/commit/108351db49df506a7bad70ac509e13f27f017998))
* **client:** add missing theme styles in header ([59fd128](https://github.com/discordplace/discord.place/commit/59fd128d14289eb73c19a3cc131db97d3b24a343))
* **client:** add unoptimized-aware image wrapper ([d50803c](https://github.com/discordplace/discord.place/commit/d50803ce266ebd9803a4f340548f1cabafaf4991))
* **client:** adjust CSS classes for better layout and hover effects in the Header component ([6c59916](https://github.com/discordplace/discord.place/commit/6c59916cb1452da95a674f2cad0ed177c8aca1bc))
* **client:** always heal user avatar on render error ([bf9573b](https://github.com/discordplace/discord.place/commit/bf9573bfd1d15511cbdf39dae7a0a48ee363af87))
* **client:** avoid null dashboard search value ([b2bcd5c](https://github.com/discordplace/discord.place/commit/b2bcd5c1a5501ecd21c173a85cd74a41f68fa6de))
* **client:** avoid null value in manage inputs ([5db86d7](https://github.com/discordplace/discord.place/commit/5db86d78a8771ceff235dfcbdb3aa03bca02fe0e))
* **client:** close modals on outside click ([fcd8389](https://github.com/discordplace/discord.place/commit/fcd8389259135081faa163ff6ddb26c68e7bd31e))
* **client:** derive manage form changes during render ([760c7e2](https://github.com/discordplace/discord.place/commit/760c7e223e8846738632d43e4d3b054544080b0b))
* **client:** distinct backdrop for avatar placeholder ([c55c0a6](https://github.com/discordplace/discord.place/commit/c55c0a6bda57e808c3cc1651cd309b4b536652a7))
* **client:** drop accidentally committed tools WIP from pagination fix ([4f41a61](https://github.com/discordplace/discord.place/commit/4f41a6134d6f63872d7c1f80c962222d3c01056f))
* **client:** eager-load the LCP server card icon ([30d27da](https://github.com/discordplace/discord.place/commit/30d27da97307f52b5b2cce656f62d42a65fe6069))
* **client:** handle undefined files in step validation ([0a44231](https://github.com/discordplace/discord.place/commit/0a4423148a3891cae10de61da1d722ba10947536))
* **client:** heal user avatars on render error instead of pre-check ([01b2ca2](https://github.com/discordplace/discord.place/commit/01b2ca257c48326f0b3d7d81b097a0a72ac0dd03))
* **client:** ignore transient 429s in grant-scope polling ([aaced7c](https://github.com/discordplace/discord.place/commit/aaced7cac8a63f9d3973b6aa756655c732c712ac))
* **client:** keep services dropdown open with floating ui ([235a659](https://github.com/discordplace/discord.place/commit/235a659a14ec64bdb556c31ef16918672bcf9968))
* **client:** let placeholder backdrop win over caller bg ([bcd3d2e](https://github.com/discordplace/discord.place/commit/bcd3d2ed4c0455bcccd56ef9d6e07d9888e42f8d))
* **client:** pass server/bot id before review id in review actions ([5c76c6a](https://github.com/discordplace/discord.place/commit/5c76c6a29c8c8322feb2cad2485824ef0b58152f))
* **client:** properly sanitize raw HTML in markdown rendering ([194f064](https://github.com/discordplace/discord.place/commit/194f064a09059c05a9e2807b2d80e586ee1c26b5))
* **client:** read status payload on 503 instead of showing unknown ([e665a04](https://github.com/discordplace/discord.place/commit/e665a04fb1678908b4fbdcc8e47cfdb3ddc50096))
* **client:** remove mobileOverride prop from NewServer component and adjust Select styles ([62e9f3c](https://github.com/discordplace/discord.place/commit/62e9f3cca76b4ff409a81cf7ea098f195a8fb259))
* **client:** remove unnecessary check ([36c98e3](https://github.com/discordplace/discord.place/commit/36c98e358056d5e21b57a74ce86189a215e7355f))
* **client:** remove unnecessary position fixed from new server page ([ed69499](https://github.com/discordplace/discord.place/commit/ed6949978b1b3a9fe7b540fb7dfe012026387cfd))
* **client:** reset dashboard page on tab change ([b4653fe](https://github.com/discordplace/discord.place/commit/b4653fef41bb3e177cf8c7deb78480fcae0e8035))
* **client:** return 503 from status proxy when backend unreachable ([f4755cf](https://github.com/discordplace/discord.place/commit/f4755cfe0beb863fea5ad51e82b431b2496791b3))
* **client:** share avatar heal across component instances ([e908b42](https://github.com/discordplace/discord.place/commit/e908b422d414b654c8ded5e8415d70a3a2c8162a))
* **client:** share avatar heal and add gif fallback ([82e1fd4](https://github.com/discordplace/discord.place/commit/82e1fd4e9d31db6d359e5f4d2c577523e3fed0e0))
* **client:** show default avatars and fix review reply layout ([2e97d44](https://github.com/discordplace/discord.place/commit/2e97d442e2bc5afac84f7cfb5758c4003e9a7c32))
* **client:** sort object keys in UserAvatar ([b7a0063](https://github.com/discordplace/discord.place/commit/b7a0063bbfb3bfd352e12701e7181ddb440d4605))
* **client:** tighten markdown prose spacing and use CommonMark whitespace ([a8bc9bb](https://github.com/discordplace/discord.place/commit/a8bc9bb25ce3951d430c2fc4385d535b07961123))
* **client:** treat non-image probe bodies as dead avatars ([3bacb4a](https://github.com/discordplace/discord.place/commit/3bacb4a4e149e5da71357f96eab6cc81f676ffa9))
* **client:** update link display to use curly braces for JSX expression to ensure proper rendering ([6926b2a](https://github.com/discordplace/discord.place/commit/6926b2a2074820c499602fc0feff5fa12c1cf278))
* **client:** use FaLinkedin instead of SiLinkedin ([b7e0cf1](https://github.com/discordplace/discord.place/commit/b7e0cf1b0c0d81ba07219259b524142a23a0c281))
* **client:** use stable keys for sidebar tab groups ([7e83862](https://github.com/discordplace/discord.place/commit/7e83862232bf4b8e0478ae4869775cb0f5b4fddb))
* **client:** validate bot ids before fetching ([05c054e](https://github.com/discordplace/discord.place/commit/05c054e789779060bf8942be3d157ed89b246407))
* **client:** validate ids on all dynamic routes ([9c56478](https://github.com/discordplace/discord.place/commit/9c56478746d11cd5163062928bcb8ee9f5c2ac36))
* handle missing emoji images in OG generation ([#224](https://github.com/discordplace/discord.place/issues/224)) ([3efd22f](https://github.com/discordplace/discord.place/commit/3efd22f3efc474891944c06e788c2a1960b00740))
* handle non-2xx responses for /api/status gracefully ([#221](https://github.com/discordplace/discord.place/issues/221)) ([7fe0319](https://github.com/discordplace/discord.place/commit/7fe03193935575ce270ec203ce05ec8890794d7a))
* ignore unavailable guilds in top servers ([65e89a3](https://github.com/discordplace/discord.place/commit/65e89a3165f74ba0e36f0dd6a964ba897107700b))
* prevent false DOWN reports in the status badge ([5d89bf6](https://github.com/discordplace/discord.place/commit/5d89bf61500350be3162cd7fd4408378f75dc0f9))
* prevent React crash when toast.error receives an Error object ([#225](https://github.com/discordplace/discord.place/issues/225)) ([383c87a](https://github.com/discordplace/discord.place/commit/383c87a5e584541f498f375352b9fd6a33164a96))
* Prevent unhandled promise rejection on profile view increment ([7d84ed5](https://github.com/discordplace/discord.place/commit/7d84ed56ad7a53baf633e218213cde30fa6c8cfe))
* prevent unhandled promise rejection on profile view increment ([#223](https://github.com/discordplace/discord.place/issues/223)) ([7d84ed5](https://github.com/discordplace/discord.place/commit/7d84ed56ad7a53baf633e218213cde30fa6c8cfe))
* Prevent WebGL TypeError when context creation fails ([#222](https://github.com/discordplace/discord.place/issues/222)) ([d14b604](https://github.com/discordplace/discord.place/commit/d14b604ebdf4eb8cec3702d1d8061bac8b9beba1))
* proxy status API requests to prevent client-side fetch errors ([#220](https://github.com/discordplace/discord.place/issues/220)) ([806c22d](https://github.com/discordplace/discord.place/commit/806c22dec43a8e304c12c7ff2f5e399bee8357f5))
* resolve Sentry frontend issues and harden request errors ([eb5679f](https://github.com/discordplace/discord.place/commit/eb5679f61e19aa82382dffad101cc6da0c39d17a))
* **server:** validate invites via public lookup ([a9da6a6](https://github.com/discordplace/discord.place/commit/a9da6a659a94208f74b2c071d0c66d66fc702300))
* update HiPlay import from react-icons/hi to react-icons/hi2 ([0bd8895](https://github.com/discordplace/discord.place/commit/0bd88951957a319ca10f45d948fe5b3f3151efa8))
* use internal API origin server-side and bypass remote image optimization ([a713b09](https://github.com/discordplace/discord.place/commit/a713b09593985582ce5da7a0d0b12dfffebc3a1e))

## [3.2.0](https://github.com/discordplace/discord.place/compare/client@v3.1.0...client@v3.2.0) (2026-06-09)


### Features

* **client:** add no-undef rule to enforce variable declaration checks ([098edc4](https://github.com/discordplace/discord.place/commit/098edc401c06d7052c562305638df18c8a4cbbb2))


### Bug Fixes

* **client:** import missing useRouter from next/navigation in header ([9f81b21](https://github.com/discordplace/discord.place/commit/9f81b2167fa3e48efdefa475f9ca410a7bb7005f))

## [3.1.0](https://github.com/discordplace/discord.place/compare/client@v3.0.1...client@v3.1.0) (2026-06-09)


### Features

* **client:** add unoptimized prop for animated emojis ([1ebcb1a](https://github.com/discordplace/discord.place/commit/1ebcb1a7299c3e7db5683296137db0d317e59929))


### Bug Fixes

* **client:** add missing config import ([3201728](https://github.com/discordplace/discord.place/commit/32017281a6f4a5120910ee726527d21c88145dbd))
* **client:** add missing light theme styling in header ([66d2692](https://github.com/discordplace/discord.place/commit/66d2692f11d12d16df6b017bcf80ec2b4a792f6c))
* **client:** adjust width of the status badge ([a3d47aa](https://github.com/discordplace/discord.place/commit/a3d47aa0fc00ba981153693153db46a1ebf59f46))
* **client:** update wrong config import path ([550b614](https://github.com/discordplace/discord.place/commit/550b6146d401b5b3938c837a1f486bb606c25e06))

## [3.0.1](https://github.com/discordplace/discord.place/compare/client@v3.0.0...client@v3.0.1) (2026-06-09)


### Bug Fixes

* **client/footer:** add missing t import ([3ef7cfb](https://github.com/discordplace/discord.place/commit/3ef7cfbd3105c27c5c29349c51f26d84ce5a3d0d))
* **client:** align text to the left for better readability in the services dropdown component ([af5cdc6](https://github.com/discordplace/discord.place/commit/af5cdc67cb9e5aa80aa239d68416da51b9c06752))
* **client:** disable no-unknown-classes rule and revert back it's auto fixes ([c85e984](https://github.com/discordplace/discord.place/commit/c85e98425798a69e5274dc88439c5e9d6b4759b7))
* **client:** redirect to home page after successful logout ([d709232](https://github.com/discordplace/discord.place/commit/d709232ffaba4169db659d8cabb9ebff0426cbec))
* **client:** remove redundant metadata entry ([ddddd4f](https://github.com/discordplace/discord.place/commit/ddddd4fb49a4cfb3ef802c83a512f87763332753))
* **client:** update error message styling for better readability ([55ba202](https://github.com/discordplace/discord.place/commit/55ba202cce2aa2ac445a084303c428f9aa402121))
* **client:** update profile card badges container to use items-center ([7e38455](https://github.com/discordplace/discord.place/commit/7e38455097efea69514b44f6c70b2d9b814bf47b))
* remove test button ([0fc58e3](https://github.com/discordplace/discord.place/commit/0fc58e3bd484305a3d4905f0aeccaa54cadc155d))

## [3.0.0](https://github.com/discordplace/discord.place/compare/client@v2.0.0...client@v3.0.0) (2026-06-09)


### ⚠ BREAKING CHANGES

* upgrade Next.js to v16, Tailwind to v4, and overhaul UI/tooling ([#215](https://github.com/discordplace/discord.place/issues/215))

### Features

* upgrade Next.js to v16, Tailwind to v4, and overhaul UI/tooling ([#215](https://github.com/discordplace/discord.place/issues/215)) ([7f3ee50](https://github.com/discordplace/discord.place/commit/7f3ee50d936b44aff66f916a4d6ba2d1ee25ac03))


### Bug Fixes

* update local development ports in README, config files, and package.json ([34073da](https://github.com/discordplace/discord.place/commit/34073da7e385ae2ef5e56806239b4b853860233c))
* update pnpm-workspace.yaml to use onlyBuiltDependencies for sharp ([1bd39e4](https://github.com/discordplace/discord.place/commit/1bd39e48ae81c1b5447488ee9b50687c39aa9c12))

## [2.0.0](https://github.com/discordplace/discord.place/compare/client@v1.24.0...client@v2.0.0) (2026-05-22)


### ⚠ BREAKING CHANGES

* **client/sounds:** move renderConfetti state declaration to top

### Features

* **client/api:** enable dynamic rendering for health check endpoint ([c722070](https://github.com/discordplace/discord.place/commit/c722070d2b1e336772ab0acdf92b4b6614a4cf72))


### Bug Fixes

* **client/sounds:** move renderConfetti state declaration to top ([39f337c](https://github.com/discordplace/discord.place/commit/39f337c11654f12c5878829cd8d3b6f5ea978aec))
* **client/sounds:** refactor audio file handling and add missing translations ([5a77d1f](https://github.com/discordplace/discord.place/commit/5a77d1f671311a8d8246416870c118bf5c6c6916))

## [1.24.0](https://github.com/discordplace/discord.place/compare/client@v1.23.0...client@v1.24.0) (2026-05-21)


### Features

* add health check endpoints ([1c9c8c0](https://github.com/discordplace/discord.place/commit/1c9c8c09ca89ee37e5b2babeb3555c7558476600))
* **client:** move analytics from Rybbit to Umami ([81913c4](https://github.com/discordplace/discord.place/commit/81913c45809c9231d16119372a7c45be9df15f50))
* migrate from react-lottie to lottie-react ([2870435](https://github.com/discordplace/discord.place/commit/2870435b124f123636ab020cce4b8383a1fb564b))


### Bug Fixes

* **client:** remove unused iframe for status badge ([55d6221](https://github.com/discordplace/discord.place/commit/55d6221f3bdb4df3dcf880b607db5c1bc6bab237))

## [1.23.0](https://github.com/discordplace/discord.place/compare/client@v1.22.0...client@v1.23.0) (2026-05-15)


### Features

* **client/markdown:** disable link rendering for img tags ([26913e1](https://github.com/discordplace/discord.place/commit/26913e1dbd6319a993670ca4b2c602b316b51a0e))
* **server/bots:** add Force Refresh functionality for data synchronization ([d4ec1bc](https://github.com/discordplace/discord.place/commit/d4ec1bc0e0702521dbcc3ba05a3c1065b1c08549))
* update custom hostnames ([d05b767](https://github.com/discordplace/discord.place/commit/d05b7673ed9ee1e7fd4c9d9c721b664f095fd3d1))


### Bug Fixes

* **client/bots:** remove MdSync icon for force refresh button ([a9346a8](https://github.com/discordplace/discord.place/commit/a9346a82448403ada9cecdcccbe5696c9d36392d))
* **client/bots:** remove MdSync icon for force refresh button ([bd21f16](https://github.com/discordplace/discord.place/commit/bd21f165259950e566a0ef857d5183b1193569c8))
* **client/markdown:** stabilize emoji parsing and normalize curl language detection ([1e918b8](https://github.com/discordplace/discord.place/commit/1e918b889ac6e3152567b6133198f54f65208e84))

## [1.22.0](https://github.com/discordplace/discord.place/compare/client@v1.21.0...client@v1.22.0) (2026-02-12)


### Features

* **bots:** add average approval-time stats to new bot submission flow ([#207](https://github.com/discordplace/discord.place/issues/207)) ([16cddb1](https://github.com/discordplace/discord.place/commit/16cddb12a7b35c235793435c7f69c58814e78918))
* **client/tooltip:** add disableHoverableContent prop ([312a147](https://github.com/discordplace/discord.place/commit/312a14796ef2720d901dd87108665c46190eee96))
* **servers:** add NSFW channels reporting to requirement check card ([8307de2](https://github.com/discordplace/discord.place/commit/8307de22d78574d031c62fdaa1120fe9c99e891b))


### Bug Fixes

* **client/reviews:** remove hover effects to improve mobile responsiveness ([5f7de46](https://github.com/discordplace/discord.place/commit/5f7de46500322dd9d1143e724a0ab4ff6935f834))
* disable session replay for analytics script ([484882e](https://github.com/discordplace/discord.place/commit/484882e4abafe4f4d2faf74f356a65f8a8cadc2e))

## [1.21.0](https://github.com/discordplace/discord.place/compare/client@v1.20.1...client@v1.21.0) (2025-08-26)


### Features

* **sounds:** add download and share options to waveform component ([#200](https://github.com/discordplace/discord.place/issues/200)) ([f10d0c7](https://github.com/discordplace/discord.place/commit/f10d0c7b1403c23b326d2f3888a204c28582b769))


### Bug Fixes

* conditionally render analytics script in production environment ([#199](https://github.com/discordplace/discord.place/issues/199)) ([09e3f2d](https://github.com/discordplace/discord.place/commit/09e3f2dcb97b1d0efc8b44e2967ea74ccf0d1add))

## [1.20.1](https://github.com/discordplace/discord.place/compare/client@v1.20.0...client@v1.20.1) (2025-08-25)


### Bug Fixes

* update FetchTemplateDetails endpoint and add missing template details route ([7a1f8f9](https://github.com/discordplace/discord.place/commit/7a1f8f997da74a9cc02ff7f5fa27767c1ea65cbf))

## [1.20.0](https://github.com/discordplace/discord.place/compare/client@v1.19.0...client@v1.20.0) (2025-08-25)


### Features

* add new custom hostnames ([6dd1b73](https://github.com/discordplace/discord.place/commit/6dd1b736d0021157eddc43e07cda3e27929af3e9))
* display formatted prices for Tripled Votes and Standed Out buttons ([#190](https://github.com/discordplace/discord.place/issues/190)) ([3cb20ca](https://github.com/discordplace/discord.place/commit/3cb20cada052754bb7652b6fb2ab43bf940b5974))


### Bug Fixes

* update emoji page FAQ localization to correct keys ([0e541e1](https://github.com/discordplace/discord.place/commit/0e541e1f7fd1d70d131d264662913a37ba4c8e9d))
* update FAQ localization key ([7b5565d](https://github.com/discordplace/discord.place/commit/7b5565d10f708558348da0ef8d81f33b57122385))
* update react-icons package URL to use CDN ([30226b2](https://github.com/discordplace/discord.place/commit/30226b217f91dbee60f224f76faffcdaaf397e67))
* update react-icons package URLs to use CDN ([7213949](https://github.com/discordplace/discord.place/commit/7213949cecfdafc1c2f527ff8a44e6a547e339e8))
* update translation key for FAQ instructions in Question2 component ([3732989](https://github.com/discordplace/discord.place/commit/3732989e0bb70e03e42a7437743572a41a351f03))

## [1.19.0](https://github.com/discordplace/discord.place/compare/client@v1.18.0...client@v1.19.0) (2025-06-16)


### Features

* **client:** profiles social media links part redesign & new socials ([#188](https://github.com/discordplace/discord.place/issues/188)) ([555a160](https://github.com/discordplace/discord.place/commit/555a160856f7978cef166ef63a0766285bd7c4a1))
* **client:** remove sentry ([1f8f2c9](https://github.com/discordplace/discord.place/commit/1f8f2c9cc67552eb6c197c6c185b750b13bd68c3))
* enhance theme toggle with view transitions ([ed1050e](https://github.com/discordplace/discord.place/commit/ed1050ee6b4380283f24bc7c438a909d2de71d4d))
* remove new badges from theme service ([b7abc24](https://github.com/discordplace/discord.place/commit/b7abc2416fb95bcf728600c55f5131422bc1d64b))


### Bug Fixes

* **client/styles:** add missing animation properties for radix dropdown menus ([fe3e627](https://github.com/discordplace/discord.place/commit/fe3e62737985f919d5c51e64bf569b110db7a792))
* **client:** add arrow component to various dropdowns ([9a0bfda](https://github.com/discordplace/discord.place/commit/9a0bfda5d2af6ba0879c6f70212915c229d77252))
* **client:** add CLIENT_SECRET to example environment file ([088c828](https://github.com/discordplace/discord.place/commit/088c828fbe71208aee1352a4ebee237201cb2a2e))
* **client:** add new socials to socialsThatHavePrefix array ([a4cc73b](https://github.com/discordplace/discord.place/commit/a4cc73b9a02cd8b9e5dd83265752e72462a32bb0))
* **client:** adjust animation properties and hover effects in Social component ([2899c3b](https://github.com/discordplace/discord.place/commit/2899c3bbbf4328d3dd8c54f6685958a8462f62aa))
* **client:** correct dropdown menu animations for open and closed states ([55c054f](https://github.com/discordplace/discord.place/commit/55c054fe5ca7ff45654e9b7a1ee5700eb1b793c2))
* **client:** correct dropdown menu animations for open and closed states ([7fda0db](https://github.com/discordplace/discord.place/commit/7fda0db4f3332e31216989f3599a2e65687996f6))
* **client:** handle correctly remotePatterns URL errors in next.config file ([1ad83fd](https://github.com/discordplace/discord.place/commit/1ad83fdf50d25755e975938fbe94fa99fcced012))
* **client:** make dropdown menu animations side aware ([9ca58b5](https://github.com/discordplace/discord.place/commit/9ca58b52a3f8617cbc00deaac44bc6b564de26de))
* **client:** update bluesky regex to use correct domain ([da1da77](https://github.com/discordplace/discord.place/commit/da1da77efe823eed56c2fa858bb9cad89224d8b3))
* **client:** update environment variable for CDN URL to NEXT_PUBLIC_CDN_URL ([5c31c8a](https://github.com/discordplace/discord.place/commit/5c31c8ac597a64faffd240fb56be7a34ab7f1b0b))
* **client:** update Twitter icon import in getIcon function ([9ba43a1](https://github.com/discordplace/discord.place/commit/9ba43a105605b64716f835ff919fe159b5bd236f))
* use CDN_URL environment variable instead of plain texts & config files ([52836bc](https://github.com/discordplace/discord.place/commit/52836bc0a56f7ebe6616972a1148702df024602e))
* view transitions for theme toggle in account page aswell ([9c7458d](https://github.com/discordplace/discord.place/commit/9c7458d26866c4b8faa971df379f6b4fd8772768))

## [1.18.0](https://github.com/discordplace/discord.place/compare/client@v1.17.0...client@v1.18.0) (2025-05-01)


### Features

* add new custom hostnames and remove old ones ([afea73a](https://github.com/discordplace/discord.place/commit/afea73a2d59d85deb1344942b600770311656e61))
* **client:** add Sentry configuration ([7d14b2c](https://github.com/discordplace/discord.place/commit/7d14b2c387c670ea6f4e1d1936433af214f1848f))
* **Header/ServicesDropdown:** add upcoming service ([7dacc08](https://github.com/discordplace/discord.place/commit/7dacc08929a0738a68ce18f98fbde8c6d7085ae5))
* integrate ReportableArea component into emoji, sound, and theme content pages ([aa5309d](https://github.com/discordplace/discord.place/commit/aa5309df420221c9c7cc86506642894f9e4e4b4b))
* redesign theme cards ([8c90807](https://github.com/discordplace/discord.place/commit/8c908070d7751e6bdeb83a75454cbf4f21b3c94e))
* redesign theme cards and update server side logging ([#185](https://github.com/discordplace/discord.place/issues/185)) ([8c90807](https://github.com/discordplace/discord.place/commit/8c908070d7751e6bdeb83a75454cbf4f21b3c94e))
* reduce react-icons bundle size ([#184](https://github.com/discordplace/discord.place/issues/184)) ([f2ec941](https://github.com/discordplace/discord.place/commit/f2ec941dcb914d9b664868459e22191c7ec2887e))
* remove Cloudflare integration and related IP blocking functionality ([31af96f](https://github.com/discordplace/discord.place/commit/31af96fb79ae48ce0de86565b146813af41579e1))
* some visual updates ([7f2fd8f](https://github.com/discordplace/discord.place/commit/7f2fd8f00f4649993677ccc64433a706baca62ac))


### Bug Fixes

* add forgotten CreateReminder endpoint ([6046884](https://github.com/discordplace/discord.place/commit/60468845fe934a93d6059d11330296b3de90a9de))
* add max width to error state in active timeouts section ([1eef7dd](https://github.com/discordplace/discord.place/commit/1eef7dd67b7cf83b6a2b3984ec0bbf98fbc90c5d))
* always return errors in toast promises ([6d070e4](https://github.com/discordplace/discord.place/commit/6d070e465f37fb1145334f72b19d3e08d681e9eb))
* **Dashboard:** reset page after actions ([5660cd6](https://github.com/discordplace/discord.place/commit/5660cd65c422fcc6af020cb29074a2ece3935f4e))
* **dashboard:** update success and loading messages for review actions ([7986618](https://github.com/discordplace/discord.place/commit/7986618e615e6b8946c1aae8723319b2e59d04a4))
* disable unoptimized loading images (GIF's excluded) ([850c0ea](https://github.com/discordplace/discord.place/commit/850c0ea619c2892c2a5c6c9e2f3b5a471ca3ac2d))
* do not return errors in promise toasts ([26969e8](https://github.com/discordplace/discord.place/commit/26969e86fb7966757dfcabc2210157b2ac8d1fb9))
* enable unoptimized image loading for ServerIcon component ([6eda2e7](https://github.com/discordplace/discord.place/commit/6eda2e7231c68c01abf8c470a1c12afaaf575689))
* **getUser:** update import to use ServerRequestClient for user requests ([fd506c7](https://github.com/discordplace/discord.place/commit/fd506c79ed6477667f465891e7139cbbbe091aba))
* **locales:** add missing toast messages for profile editing actions ([5cd23cc](https://github.com/discordplace/discord.place/commit/5cd23cc0f58851b7dedc2752be20c043ddf8b8f5))
* **locales:** update fileSizeExceeded message to use {{size}} instead of {{maxSize}} ([e3f3bc9](https://github.com/discordplace/discord.place/commit/e3f3bc92536433979a53a677652f606f9232ae25))
* make unoptimized github repository owner avatar urls ([26d3b3c](https://github.com/discordplace/discord.place/commit/26d3b3c513ab44970f0e1e1f9fc1d673f82f480e))
* **Pagination:** don't change page if input is invalid ([cfa6bbb](https://github.com/discordplace/discord.place/commit/cfa6bbbec490a68c70369e808ad6b98f825b4e7a))
* remove nested css usage ([786323c](https://github.com/discordplace/discord.place/commit/786323cc82c12683610d02c8f383e0ee3311ab2d))
* remove toast error handling from response interceptor ([b809815](https://github.com/discordplace/discord.place/commit/b809815be2e54d7a1274bef7754225ed17fabce5))
* resolve layout shift issue with radix-ui ([32a3b25](https://github.com/discordplace/discord.place/commit/32a3b25bd1fbb3fd1f8c0641c4029c914c1a73de))
* **ThemeCard:** add localization ([fe89d54](https://github.com/discordplace/discord.place/commit/fe89d54bea0cd2f5dfaa2bdea59b948858a48c13))
* **ThemeCard:** add missing message input placeholder localization ([2c79ddf](https://github.com/discordplace/discord.place/commit/2c79ddf2824f64c9f16da6b37fb97451fe2d71a0))
* **ThemeCard:** change layout from grid to flex for user flags display ([ffa5950](https://github.com/discordplace/discord.place/commit/ffa5950301fcad93f66921478c049d21b6bc2557))
* **ThemeCard:** replace hardcoded quote with correct translations ([3aecf89](https://github.com/discordplace/discord.place/commit/3aecf89a32bca5f8bfa06dd4051d4e42fc11a381))
* **Themes:** remove duplicates ([2f1b035](https://github.com/discordplace/discord.place/commit/2f1b035c55a62780ce6a523cdd581a3ebd3c7594))
* **Themes:** use not equal operator for active reportable area condition ([4aa5e3d](https://github.com/discordplace/discord.place/commit/4aa5e3d0cdd808ed9f20c11027e72e50ea494f11))
* **webhook:** improve error handling for test webhook failures ([543c5cc](https://github.com/discordplace/discord.place/commit/543c5cc2a7a9f182b3924f9232e7100d3e484ac0))
* wrap most voted badge label in a truncate span ([6dfbb40](https://github.com/discordplace/discord.place/commit/6dfbb40c78ec2fd8a803d29993edd5878161dc58))


### Reverts

* "fix: do not return errors in promise toasts" ([0d4ea96](https://github.com/discordplace/discord.place/commit/0d4ea9616ff97d0dd0b8da22e6b3dd008abf6307))

## [1.17.0](https://github.com/discordplace/discord.place/compare/client@v1.16.0...client@v1.17.0) (2025-03-18)


### Features

* add custom iframe component to markdown rendering ([5e3dfd9](https://github.com/discordplace/discord.place/commit/5e3dfd95e4f40ccd21a401524185c855ca0b2c68))
* Add initial configuration for commit linting and husky, update license format ([551f0a5](https://github.com/discordplace/discord.place/commit/551f0a5256b924ce2d6baed9bd475db11d1cacb6))
* add localization support for markdown iframe component ([98db092](https://github.com/discordplace/discord.place/commit/98db09255af12a415b9a7e00a338e7dfea6ef4dc))
* add most voted badge to bot/server cards based on monthly votes ([#155](https://github.com/discordplace/discord.place/issues/155)) ([8b7f12e](https://github.com/discordplace/discord.place/commit/8b7f12e31e68f3fd4e131d5f3e25bb5379f59abd))
* add rehype-sanitize for allowing iframes ([90c730c](https://github.com/discordplace/discord.place/commit/90c730c5687d8d614753c8809130e103fb0f5115))
* add snowfall effect to LayoutContent ([53b450f](https://github.com/discordplace/discord.place/commit/53b450f7f1aea2e7dc653135f72bdc7d79b32a69))
* add unique keys for avatars, icons and banners ([#109](https://github.com/discordplace/discord.place/issues/109)) ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* add unique keys for avatars, icons and banners in ImageFromHash components ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* **analytics:** move to Plausible Analytics ([92f80a3](https://github.com/discordplace/discord.place/commit/92f80a39da79701ff3ed4fdb58ac466ac0f66b82))
* **auth:** enhance applications entitlements scope handling and error messaging ([0e2d09e](https://github.com/discordplace/discord.place/commit/0e2d09e5f5f1f8a9609d20b8f47515325a37a81b))
* **bots:** add owner check when adding new bots ([#164](https://github.com/discordplace/discord.place/issues/164)) ([5406138](https://github.com/discordplace/discord.place/commit/54061388a9c7ad5232bb6f8b8604c7c5482ebf13))
* **bots:** allowing iframe in markdowns ([#168](https://github.com/discordplace/discord.place/issues/168)) ([e9c9188](https://github.com/discordplace/discord.place/commit/e9c918831b5ba534d0e7270ea234b7d33bd67baf))
* **client/locales:** update webhook subtitles to include IPv6 support notice ([6916a51](https://github.com/discordplace/discord.place/commit/6916a510999efd7de7855dd431b4e7f7475f9b3e))
* **client:** set axios defaults to include credentials in requests ([25a44fe](https://github.com/discordplace/discord.place/commit/25a44febcbbdf3a809f842ab9ecd48392a60ad70))
* **config:** increase bot description max length to 8192 characters ([336d4e3](https://github.com/discordplace/discord.place/commit/336d4e3d50313a127a28289142821c4e13dd49ea))
* **dashboard/bot-denies:** add restore functionality for bot denies ([137f2db](https://github.com/discordplace/discord.place/commit/137f2dba5faccedf23e3616b4d00963c9c8e26b0))
* **dashboard/sidebar:** add new color options to badges ([2ca0f56](https://github.com/discordplace/discord.place/commit/2ca0f56489f3fde5a789bddf7d8917bc20036b4d))
* **dashboard/sidebar:** update analytics link to use Plausible Analytics ([ae45e07](https://github.com/discordplace/discord.place/commit/ae45e075dcd8af061663111aeb12a74ee6d7b570))
* **home:** make server card clickable for listed servers ([9577b3e](https://github.com/discordplace/discord.place/commit/9577b3e7245a228c9c350bf3b6ac3576aed26ebf))
* implement custom iframe component ([50ca944](https://github.com/discordplace/discord.place/commit/50ca9444753379f6b5008721033c518bd7b5a0e3))
* **markdown:** add tooltip support for Discord emojis ([d075969](https://github.com/discordplace/discord.place/commit/d075969e3420c0b5c79a09fca48c343e28d94130))
* **markdown:** support for Discord emojis and render emojis using twemoji ([7960c73](https://github.com/discordplace/discord.place/commit/7960c7365375415e55210aad50be8f8c87cac353))
* **markdown:** support for Discord emojis and render emojis using twemojis ([#169](https://github.com/discordplace/discord.place/issues/169)) ([7960c73](https://github.com/discordplace/discord.place/commit/7960c7365375415e55210aad50be8f8c87cac353))
* **profile/socials:** update styles ([#158](https://github.com/discordplace/discord.place/issues/158)) ([359831b](https://github.com/discordplace/discord.place/commit/359831bc818538ad650a988c39ae81dfe13e9a58))
* redesign Active Reminders page with expandable details ([#104](https://github.com/discordplace/discord.place/issues/104)) ([c226257](https://github.com/discordplace/discord.place/commit/c226257b13349e4437219774b74ce57788b36af9))
* redesign avatar/icon/banner components logic's ([#106](https://github.com/discordplace/discord.place/issues/106)) ([cfd5344](https://github.com/discordplace/discord.place/commit/cfd53441ee79e26ef4d0ff1f51ccd928630f9135))
* redesign Tooltip usage in premium page ([#102](https://github.com/discordplace/discord.place/issues/102)) ([f191366](https://github.com/discordplace/discord.place/commit/f1913661481fc5cd80b11e39a88d89b24b838460))
* remove snowfall effect ([#153](https://github.com/discordplace/discord.place/issues/153)) ([e8e146d](https://github.com/discordplace/discord.place/commit/e8e146d59d967b507b8220a0be76a0384bffa613))
* **reviews:** implement actual pagination functionality ([#161](https://github.com/discordplace/discord.place/issues/161)) ([877e16c](https://github.com/discordplace/discord.place/commit/877e16cec5ee64d33003a6920f1919c2db33fe45))
* **sounds:** add loud sound warning modal ([#180](https://github.com/discordplace/discord.place/issues/180)) ([d1cc003](https://github.com/discordplace/discord.place/commit/d1cc003b4878682077655fd9f40aa93cd4f0dab4))
* update report something button to use Link for redirecting github issues ([b0267bb](https://github.com/discordplace/discord.place/commit/b0267bb6ce93a22a3535e774cfa3c77aeb5d0fef))
* **Webhooks:** add language support for Discord webhooks ([#176](https://github.com/discordplace/discord.place/issues/176)) ([ba2a208](https://github.com/discordplace/discord.place/commit/ba2a20846c2c1bda39bb8f70de0687ae3e498cf1))
* **Webhooks:** add retry logic ([#177](https://github.com/discordplace/discord.place/issues/177)) ([66873ee](https://github.com/discordplace/discord.place/commit/66873ee83aaa7b4123e9a722fc6c3d498dbe8ff7))
* **Webhooks:** implement testing webhook button for bots and servers ([de28b64](https://github.com/discordplace/discord.place/commit/de28b64eff178dd699acfc7d058cc2c060425d38))
* **Webhooks:** support for Discord webhooks ([54a46a2](https://github.com/discordplace/discord.place/commit/54a46a227bdaea6cde82f1f57f50fd70f7e96dbd))


### Bug Fixes

* **account:** localize create profile modal title and description ([3df5440](https://github.com/discordplace/discord.place/commit/3df5440961510b5c158b169f6e50a5688034cce7))
* add FetchPresences endpoint and update fetchPresences function to use it ([b47fbcc](https://github.com/discordplace/discord.place/commit/b47fbcc5f8fab07ecb0b288bc50de2a472bc8839))
* add styles for recent deliveries section to improve responsiveness ([6269e2d](https://github.com/discordplace/discord.place/commit/6269e2dddb7b9056607fecfb478fa963dfc39b6d))
* adjust max width of container for better layout ([8469430](https://github.com/discordplace/discord.place/commit/84694305eb2f413489b047be5787592b1f2987c9))
* adjust max-width for reminder text in ActiveReminders component ([#110](https://github.com/discordplace/discord.place/issues/110)) ([8fc0c6d](https://github.com/discordplace/discord.place/commit/8fc0c6da39eaf9030738c5883fe62c260a1378bd))
* **Authentication:** delete token cookie on logout ([#123](https://github.com/discordplace/discord.place/issues/123)) ([9083f14](https://github.com/discordplace/discord.place/commit/9083f14e90a45b9d5240d92feb353c330dfad5ed))
* change request logic for client's server-side requests ([#172](https://github.com/discordplace/discord.place/issues/172)) ([0b447eb](https://github.com/discordplace/discord.place/commit/0b447eb67ed97c55e79d0e298cc5e51eddf2d1f0))
* **client/markdown:** allow line breaks in rendered markdown content ([#95](https://github.com/discordplace/discord.place/issues/95)) ([21ec323](https://github.com/discordplace/discord.place/commit/21ec3237f3091dbba8a5435a6eab373caf923fc9))
* **client:** update default avatar image source to use environment port ([7911616](https://github.com/discordplace/discord.place/commit/791161608543a8d6f40e2e1a161f1917dae1f196))
* **client:** update default avatar image source to use environment port ([1427a38](https://github.com/discordplace/discord.place/commit/1427a38bbeca3a495f8fa942dfdebc7f968f597e))
* **config:** increase bot description max length to 4096 characters ([e35408e](https://github.com/discordplace/discord.place/commit/e35408e32da036026be868b17e9b469d2955f9f2)), closes [#152](https://github.com/discordplace/discord.place/issues/152)
* **config:** update analytics URL to use Plausible Analytics ([70912b4](https://github.com/discordplace/discord.place/commit/70912b423ab24f39a21c6181ffdb5d08bdd99648))
* **config:** update websiteId for analytics ([656a271](https://github.com/discordplace/discord.place/commit/656a2710b29a34dacc0f0fa46c9a43476d043ccc))
* correct hash extraction logic in getHashFromURL function ([#108](https://github.com/discordplace/discord.place/issues/108)) ([ed2c5bc](https://github.com/discordplace/discord.place/commit/ed2c5bc75ffbf484151b153990ece78c6e498b6e))
* **dashboard/sidebar:** remove unnecessary badge count added to bot denies tab name ([37d14bf](https://github.com/discordplace/discord.place/commit/37d14bff1977c3c999a87e7f8437fa9ae487fbc5))
* **dashboard/utils:** remove unnecessary restoreBot function parameter ([1d0681a](https://github.com/discordplace/discord.place/commit/1d0681a01893eb78903c79043885c322998a5539))
* **dashboard:** update bot routing to use correct bot ID ([a2dcaf7](https://github.com/discordplace/discord.place/commit/a2dcaf793eb4632326d2bb98200d73e417ea5004))
* deny dropdown is not working on mobile devices ([42f4882](https://github.com/discordplace/discord.place/commit/42f4882c6d2f5e2e89aca012304d1187b38b67a7))
* **DenyDropdown:** increase z-index ([7621289](https://github.com/discordplace/discord.place/commit/76212894f857db3f91cfef63a3487a8ddcfddb79))
* **ImageFromHash:** show default avatar while current source loading ([#115](https://github.com/discordplace/discord.place/issues/115)) ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* **ImageFromHash:** show default avatar while current source loading to prevent framer motion bugs ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* improve error handling for webhook test failures ([48f5971](https://github.com/discordplace/discord.place/commit/48f5971a651291459395a8a7e4970f375b8a7939))
* **markdownComponents:** update iframe consent messages and improve responsiveness ([3328857](https://github.com/discordplace/discord.place/commit/33288574a4cf35cf61c3a8f1c00f053e2d871a22))
* **markdownComponents:** validate iframe src URL before rendering ([9124730](https://github.com/discordplace/discord.place/commit/91247306f684a18496c0a7a80593b3f53d31be3a))
* **pagination:** close input on blur and update page number ([#98](https://github.com/discordplace/discord.place/issues/98)) ([901c182](https://github.com/discordplace/discord.place/commit/901c18217a24cc79483820d1ddf6ea434807f5f4))
* **pagination:** restrict input to numeric characters in pagination input ([66160af](https://github.com/discordplace/discord.place/commit/66160af51f048f88e6d34e79a902ad40283d83ee))
* **pagination:** set input type to text and input mode to numeric for pagination ([7294171](https://github.com/discordplace/discord.place/commit/72941717c2f924345de9e5e1314a700c3c20eaae))
* remove dsc.wtf from custom hostnames in client and server configurations ([9036170](https://github.com/discordplace/discord.place/commit/90361700c8ce0d8d25f7952e0c53575ffd9105ae))
* remove fixed height from Markdown components for better responsiveness ([20c0329](https://github.com/discordplace/discord.place/commit/20c032990cca3dc2cc8adfb55d24f27c86adff58))
* revalidate after successfully webhook test ([d92e8a0](https://github.com/discordplace/discord.place/commit/d92e8a0569f4459c8568b258dbfe76444ae30a7e))
* **servers/monthly-votes-graph:** adjust x-axis range for monthly votes graph ([3954db4](https://github.com/discordplace/discord.place/commit/3954db4dda533d5441077b8bcd7ed93d5c536395))
* **servers/monthly-votes-graph:** update x-axis date format to short month ([caf0e64](https://github.com/discordplace/discord.place/commit/caf0e643a64946c4093d69cb8169fa81792689a8))
* **Tabs:** update disabled condition to use totalVoters field instead of votes field ([4b6cb40](https://github.com/discordplace/discord.place/commit/4b6cb40db01905af8687226e2e0a502dc474b7e6))
* **templates-previews:** use useMemo for performance optimization Members component ([8cc5f63](https://github.com/discordplace/discord.place/commit/8cc5f63ecd5902cc4a56bb2f5f0a40e4255521db))
* **ThemeCard:** update class names to fix pointer events handling ([#117](https://github.com/discordplace/discord.place/issues/117)) ([7762745](https://github.com/discordplace/discord.place/commit/77627450da06ef19354b1a5204716ad3aaa6bbf3))
* update API URL to use relative path for production ([d5d3752](https://github.com/discordplace/discord.place/commit/d5d37529a21ed9f1d901683680e7092bf729a231))
* update API URLs to use the new domain structure ([79f4898](https://github.com/discordplace/discord.place/commit/79f489826db8bd3b1bb5fb2dadba75fcd45a7877))
* update createBot function to accept botId parameter for endpoint construction ([72ed08b](https://github.com/discordplace/discord.place/commit/72ed08bc231a20b660ed4be460a6d063c2967d72))
* update FetchPresences endpoint to use HTTPS ([0520dd5](https://github.com/discordplace/discord.place/commit/0520dd5ad5cf176f4f39d9fc4abcc2b62809b2f3))
* update getPlans function to support server-side requests ([33b8bff](https://github.com/discordplace/discord.place/commit/33b8bff4d9a3def87aeb9bcd0e684b2d5c0d1ca9))
* update GitHub regex to allow hyphens in usernames ([f560ecd](https://github.com/discordplace/discord.place/commit/f560ecdab543dcad652a2740c99a4e8b62bef009))
* update import path for ServerRequestClient in getThemeMetadata ([38274f7](https://github.com/discordplace/discord.place/commit/38274f7d3399ec34a369224404e3e133efad6b26))
* update stroke-width to strokeWidth in CollapseIcon components ([7e16434](https://github.com/discordplace/discord.place/commit/7e1643466f64b7761a31fcdd59044fb86c945485))
* use avatar_url instead of avatar in user profile page ([#112](https://github.com/discordplace/discord.place/issues/112)) ([2e056fa](https://github.com/discordplace/discord.place/commit/2e056fa0df34ba599f1f2a511243c565688267aa))
* use theme-based color for Snowfall component in LayoutContent ([3afe142](https://github.com/discordplace/discord.place/commit/3afe1421718392b7ceefab8d88589b1fb09c5605))
* **UserPage:** update avatar URL property to use camelCase ([#118](https://github.com/discordplace/discord.place/issues/118)) ([5ee91b8](https://github.com/discordplace/discord.place/commit/5ee91b83142b1fa7a4ab19b1192f73f9bc41ef0a))
* **UserProfile:** add missing parameters to getHashFromURL function calls ([#120](https://github.com/discordplace/discord.place/issues/120)) ([3caed84](https://github.com/discordplace/discord.place/commit/3caed84e1a9050894febcc8fc8d62911a3e86278))
* **Webhooks:** always use status success for Discord webhooks ([0a7c441](https://github.com/discordplace/discord.place/commit/0a7c441ccd26ef10ec86466a1eccab9cd520653b))

## [1.16.0](https://github.com/discordplace/discord.place/compare/client@v1.15.0...client@v1.16.0) (2025-03-18)


### Features

* **sounds:** add loud sound warning modal ([#180](https://github.com/discordplace/discord.place/issues/180)) ([d1cc003](https://github.com/discordplace/discord.place/commit/d1cc003b4878682077655fd9f40aa93cd4f0dab4))


### Bug Fixes

* **account:** localize create profile modal title and description ([3df5440](https://github.com/discordplace/discord.place/commit/3df5440961510b5c158b169f6e50a5688034cce7))
* improve error handling for webhook test failures ([48f5971](https://github.com/discordplace/discord.place/commit/48f5971a651291459395a8a7e4970f375b8a7939))
* revalidate after successfully webhook test ([d92e8a0](https://github.com/discordplace/discord.place/commit/d92e8a0569f4459c8568b258dbfe76444ae30a7e))

## [1.15.0](https://github.com/discordplace/discord.place/compare/client@v1.14.0...client@v1.15.0) (2025-03-02)


### Features

* **Webhooks:** add language support for Discord webhooks ([#176](https://github.com/discordplace/discord.place/issues/176)) ([ba2a208](https://github.com/discordplace/discord.place/commit/ba2a20846c2c1bda39bb8f70de0687ae3e498cf1))
* **Webhooks:** add retry logic ([#177](https://github.com/discordplace/discord.place/issues/177)) ([66873ee](https://github.com/discordplace/discord.place/commit/66873ee83aaa7b4123e9a722fc6c3d498dbe8ff7))


### Bug Fixes

* **Webhooks:** always use status success for Discord webhooks ([0a7c441](https://github.com/discordplace/discord.place/commit/0a7c441ccd26ef10ec86466a1eccab9cd520653b))

## [1.14.0](https://github.com/discordplace/discord.place/compare/client@v1.13.0...client@v1.14.0) (2025-03-01)


### Features

* **client/locales:** update webhook subtitles to include IPv6 support notice ([6916a51](https://github.com/discordplace/discord.place/commit/6916a510999efd7de7855dd431b4e7f7475f9b3e))
* update report something button to use Link for redirecting github issues ([b0267bb](https://github.com/discordplace/discord.place/commit/b0267bb6ce93a22a3535e774cfa3c77aeb5d0fef))
* **Webhooks:** implement testing webhook button for bots and servers ([de28b64](https://github.com/discordplace/discord.place/commit/de28b64eff178dd699acfc7d058cc2c060425d38))
* **Webhooks:** support for Discord webhooks ([54a46a2](https://github.com/discordplace/discord.place/commit/54a46a227bdaea6cde82f1f57f50fd70f7e96dbd))


### Bug Fixes

* add FetchPresences endpoint and update fetchPresences function to use it ([b47fbcc](https://github.com/discordplace/discord.place/commit/b47fbcc5f8fab07ecb0b288bc50de2a472bc8839))
* add styles for recent deliveries section to improve responsiveness ([6269e2d](https://github.com/discordplace/discord.place/commit/6269e2dddb7b9056607fecfb478fa963dfc39b6d))
* remove dsc.wtf from custom hostnames in client and server configurations ([9036170](https://github.com/discordplace/discord.place/commit/90361700c8ce0d8d25f7952e0c53575ffd9105ae))
* **Tabs:** update disabled condition to use totalVoters field instead of votes field ([4b6cb40](https://github.com/discordplace/discord.place/commit/4b6cb40db01905af8687226e2e0a502dc474b7e6))
* update createBot function to accept botId parameter for endpoint construction ([72ed08b](https://github.com/discordplace/discord.place/commit/72ed08bc231a20b660ed4be460a6d063c2967d72))
* update FetchPresences endpoint to use HTTPS ([0520dd5](https://github.com/discordplace/discord.place/commit/0520dd5ad5cf176f4f39d9fc4abcc2b62809b2f3))
* update getPlans function to support server-side requests ([33b8bff](https://github.com/discordplace/discord.place/commit/33b8bff4d9a3def87aeb9bcd0e684b2d5c0d1ca9))
* update GitHub regex to allow hyphens in usernames ([f560ecd](https://github.com/discordplace/discord.place/commit/f560ecdab543dcad652a2740c99a4e8b62bef009))
* update import path for ServerRequestClient in getThemeMetadata ([38274f7](https://github.com/discordplace/discord.place/commit/38274f7d3399ec34a369224404e3e133efad6b26))

## [1.13.0](https://github.com/discordplace/discord.place/compare/client@v1.12.0...client@v1.13.0) (2025-02-24)


### Features

* **markdown:** add tooltip support for Discord emojis ([d075969](https://github.com/discordplace/discord.place/commit/d075969e3420c0b5c79a09fca48c343e28d94130))
* **markdown:** support for Discord emojis and render emojis using twemoji ([7960c73](https://github.com/discordplace/discord.place/commit/7960c7365375415e55210aad50be8f8c87cac353))
* **markdown:** support for Discord emojis and render emojis using twemojis ([#169](https://github.com/discordplace/discord.place/issues/169)) ([7960c73](https://github.com/discordplace/discord.place/commit/7960c7365375415e55210aad50be8f8c87cac353))


### Bug Fixes

* change request logic for client's server-side requests ([#172](https://github.com/discordplace/discord.place/issues/172)) ([0b447eb](https://github.com/discordplace/discord.place/commit/0b447eb67ed97c55e79d0e298cc5e51eddf2d1f0))

## [1.12.0](https://github.com/discordplace/discord.place/compare/client@v1.11.0...client@v1.12.0) (2025-02-20)


### Features

* add custom iframe component to markdown rendering ([5e3dfd9](https://github.com/discordplace/discord.place/commit/5e3dfd95e4f40ccd21a401524185c855ca0b2c68))
* add localization support for markdown iframe component ([98db092](https://github.com/discordplace/discord.place/commit/98db09255af12a415b9a7e00a338e7dfea6ef4dc))
* add rehype-sanitize for allowing iframes ([90c730c](https://github.com/discordplace/discord.place/commit/90c730c5687d8d614753c8809130e103fb0f5115))
* **analytics:** move to Plausible Analytics ([92f80a3](https://github.com/discordplace/discord.place/commit/92f80a39da79701ff3ed4fdb58ac466ac0f66b82))
* **bots:** allowing iframe in markdowns ([#168](https://github.com/discordplace/discord.place/issues/168)) ([e9c9188](https://github.com/discordplace/discord.place/commit/e9c918831b5ba534d0e7270ea234b7d33bd67baf))
* **client:** set axios defaults to include credentials in requests ([25a44fe](https://github.com/discordplace/discord.place/commit/25a44febcbbdf3a809f842ab9ecd48392a60ad70))
* **dashboard/sidebar:** update analytics link to use Plausible Analytics ([ae45e07](https://github.com/discordplace/discord.place/commit/ae45e075dcd8af061663111aeb12a74ee6d7b570))
* implement custom iframe component ([50ca944](https://github.com/discordplace/discord.place/commit/50ca9444753379f6b5008721033c518bd7b5a0e3))


### Bug Fixes

* **client:** update default avatar image source to use environment port ([7911616](https://github.com/discordplace/discord.place/commit/791161608543a8d6f40e2e1a161f1917dae1f196))
* **client:** update default avatar image source to use environment port ([1427a38](https://github.com/discordplace/discord.place/commit/1427a38bbeca3a495f8fa942dfdebc7f968f597e))
* **config:** update analytics URL to use Plausible Analytics ([70912b4](https://github.com/discordplace/discord.place/commit/70912b423ab24f39a21c6181ffdb5d08bdd99648))
* **markdownComponents:** update iframe consent messages and improve responsiveness ([3328857](https://github.com/discordplace/discord.place/commit/33288574a4cf35cf61c3a8f1c00f053e2d871a22))
* **markdownComponents:** validate iframe src URL before rendering ([9124730](https://github.com/discordplace/discord.place/commit/91247306f684a18496c0a7a80593b3f53d31be3a))
* remove fixed height from Markdown components for better responsiveness ([20c0329](https://github.com/discordplace/discord.place/commit/20c032990cca3dc2cc8adfb55d24f27c86adff58))
* update API URL to use relative path for production ([d5d3752](https://github.com/discordplace/discord.place/commit/d5d37529a21ed9f1d901683680e7092bf729a231))
* update API URLs to use the new domain structure ([79f4898](https://github.com/discordplace/discord.place/commit/79f489826db8bd3b1bb5fb2dadba75fcd45a7877))

## [1.11.0](https://github.com/discordplace/discord.place/compare/client@v1.10.0...client@v1.11.0) (2025-02-17)


### Features

* **auth:** enhance applications entitlements scope handling and error messaging ([0e2d09e](https://github.com/discordplace/discord.place/commit/0e2d09e5f5f1f8a9609d20b8f47515325a37a81b))

## [1.10.0](https://github.com/discordplace/discord.place/compare/client-v1.9.1...client@v1.10.0) (2025-02-17)


### Features

* Add initial configuration for commit linting and husky, update license format ([551f0a5](https://github.com/discordplace/discord.place/commit/551f0a5256b924ce2d6baed9bd475db11d1cacb6))
* add most voted badge to bot/server cards based on monthly votes ([#155](https://github.com/discordplace/discord.place/issues/155)) ([8b7f12e](https://github.com/discordplace/discord.place/commit/8b7f12e31e68f3fd4e131d5f3e25bb5379f59abd))
* add snowfall effect to LayoutContent ([53b450f](https://github.com/discordplace/discord.place/commit/53b450f7f1aea2e7dc653135f72bdc7d79b32a69))
* add unique keys for avatars, icons and banners ([#109](https://github.com/discordplace/discord.place/issues/109)) ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* add unique keys for avatars, icons and banners in ImageFromHash components ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* **bots:** add owner check when adding new bots ([#164](https://github.com/discordplace/discord.place/issues/164)) ([5406138](https://github.com/discordplace/discord.place/commit/54061388a9c7ad5232bb6f8b8604c7c5482ebf13))
* **dashboard/bot-denies:** add restore functionality for bot denies ([137f2db](https://github.com/discordplace/discord.place/commit/137f2dba5faccedf23e3616b4d00963c9c8e26b0))
* **dashboard/sidebar:** add new color options to badges ([2ca0f56](https://github.com/discordplace/discord.place/commit/2ca0f56489f3fde5a789bddf7d8917bc20036b4d))
* **home:** make server card clickable for listed servers ([9577b3e](https://github.com/discordplace/discord.place/commit/9577b3e7245a228c9c350bf3b6ac3576aed26ebf))
* **profile/socials:** update styles ([#158](https://github.com/discordplace/discord.place/issues/158)) ([359831b](https://github.com/discordplace/discord.place/commit/359831bc818538ad650a988c39ae81dfe13e9a58))
* redesign Active Reminders page with expandable details ([#104](https://github.com/discordplace/discord.place/issues/104)) ([c226257](https://github.com/discordplace/discord.place/commit/c226257b13349e4437219774b74ce57788b36af9))
* redesign avatar/icon/banner components logic's ([#106](https://github.com/discordplace/discord.place/issues/106)) ([cfd5344](https://github.com/discordplace/discord.place/commit/cfd53441ee79e26ef4d0ff1f51ccd928630f9135))
* redesign Tooltip usage in premium page ([#102](https://github.com/discordplace/discord.place/issues/102)) ([f191366](https://github.com/discordplace/discord.place/commit/f1913661481fc5cd80b11e39a88d89b24b838460))
* remove snowfall effect ([#153](https://github.com/discordplace/discord.place/issues/153)) ([e8e146d](https://github.com/discordplace/discord.place/commit/e8e146d59d967b507b8220a0be76a0384bffa613))
* **reviews:** implement actual pagination functionality ([#161](https://github.com/discordplace/discord.place/issues/161)) ([877e16c](https://github.com/discordplace/discord.place/commit/877e16cec5ee64d33003a6920f1919c2db33fe45))


### Bug Fixes

* adjust max width of container for better layout ([8469430](https://github.com/discordplace/discord.place/commit/84694305eb2f413489b047be5787592b1f2987c9))
* adjust max-width for reminder text in ActiveReminders component ([#110](https://github.com/discordplace/discord.place/issues/110)) ([8fc0c6d](https://github.com/discordplace/discord.place/commit/8fc0c6da39eaf9030738c5883fe62c260a1378bd))
* **Authentication:** delete token cookie on logout ([#123](https://github.com/discordplace/discord.place/issues/123)) ([9083f14](https://github.com/discordplace/discord.place/commit/9083f14e90a45b9d5240d92feb353c330dfad5ed))
* **client/markdown:** allow line breaks in rendered markdown content ([#95](https://github.com/discordplace/discord.place/issues/95)) ([21ec323](https://github.com/discordplace/discord.place/commit/21ec3237f3091dbba8a5435a6eab373caf923fc9))
* **config:** increase bot description max length to 4096 characters ([e35408e](https://github.com/discordplace/discord.place/commit/e35408e32da036026be868b17e9b469d2955f9f2)), closes [#152](https://github.com/discordplace/discord.place/issues/152)
* **config:** update websiteId for analytics ([656a271](https://github.com/discordplace/discord.place/commit/656a2710b29a34dacc0f0fa46c9a43476d043ccc))
* correct hash extraction logic in getHashFromURL function ([#108](https://github.com/discordplace/discord.place/issues/108)) ([ed2c5bc](https://github.com/discordplace/discord.place/commit/ed2c5bc75ffbf484151b153990ece78c6e498b6e))
* **dashboard/sidebar:** remove unnecessary badge count added to bot denies tab name ([37d14bf](https://github.com/discordplace/discord.place/commit/37d14bff1977c3c999a87e7f8437fa9ae487fbc5))
* **dashboard/utils:** remove unnecessary restoreBot function parameter ([1d0681a](https://github.com/discordplace/discord.place/commit/1d0681a01893eb78903c79043885c322998a5539))
* **dashboard:** update bot routing to use correct bot ID ([a2dcaf7](https://github.com/discordplace/discord.place/commit/a2dcaf793eb4632326d2bb98200d73e417ea5004))
* deny dropdown is not working on mobile devices ([42f4882](https://github.com/discordplace/discord.place/commit/42f4882c6d2f5e2e89aca012304d1187b38b67a7))
* **DenyDropdown:** increase z-index ([7621289](https://github.com/discordplace/discord.place/commit/76212894f857db3f91cfef63a3487a8ddcfddb79))
* **ImageFromHash:** show default avatar while current source loading ([#115](https://github.com/discordplace/discord.place/issues/115)) ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* **ImageFromHash:** show default avatar while current source loading to prevent framer motion bugs ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* **pagination:** close input on blur and update page number ([#98](https://github.com/discordplace/discord.place/issues/98)) ([901c182](https://github.com/discordplace/discord.place/commit/901c18217a24cc79483820d1ddf6ea434807f5f4))
* **pagination:** restrict input to numeric characters in pagination input ([66160af](https://github.com/discordplace/discord.place/commit/66160af51f048f88e6d34e79a902ad40283d83ee))
* **pagination:** set input type to text and input mode to numeric for pagination ([7294171](https://github.com/discordplace/discord.place/commit/72941717c2f924345de9e5e1314a700c3c20eaae))
* **servers/monthly-votes-graph:** adjust x-axis range for monthly votes graph ([3954db4](https://github.com/discordplace/discord.place/commit/3954db4dda533d5441077b8bcd7ed93d5c536395))
* **servers/monthly-votes-graph:** update x-axis date format to short month ([caf0e64](https://github.com/discordplace/discord.place/commit/caf0e643a64946c4093d69cb8169fa81792689a8))
* **templates-previews:** use useMemo for performance optimization Members component ([8cc5f63](https://github.com/discordplace/discord.place/commit/8cc5f63ecd5902cc4a56bb2f5f0a40e4255521db))
* **ThemeCard:** update class names to fix pointer events handling ([#117](https://github.com/discordplace/discord.place/issues/117)) ([7762745](https://github.com/discordplace/discord.place/commit/77627450da06ef19354b1a5204716ad3aaa6bbf3))
* update stroke-width to strokeWidth in CollapseIcon components ([7e16434](https://github.com/discordplace/discord.place/commit/7e1643466f64b7761a31fcdd59044fb86c945485))
* use avatar_url instead of avatar in user profile page ([#112](https://github.com/discordplace/discord.place/issues/112)) ([2e056fa](https://github.com/discordplace/discord.place/commit/2e056fa0df34ba599f1f2a511243c565688267aa))
* use theme-based color for Snowfall component in LayoutContent ([3afe142](https://github.com/discordplace/discord.place/commit/3afe1421718392b7ceefab8d88589b1fb09c5605))
* **UserPage:** update avatar URL property to use camelCase ([#118](https://github.com/discordplace/discord.place/issues/118)) ([5ee91b8](https://github.com/discordplace/discord.place/commit/5ee91b83142b1fa7a4ab19b1192f73f9bc41ef0a))
* **UserProfile:** add missing parameters to getHashFromURL function calls ([#120](https://github.com/discordplace/discord.place/issues/120)) ([3caed84](https://github.com/discordplace/discord.place/commit/3caed84e1a9050894febcc8fc8d62911a3e86278))

## [1.9.1](https://github.com/discordplace/discord.place/compare/client@v1.9.0...client@v1.9.1) (2025-02-13)


### Bug Fixes

* **dashboard:** update bot routing to use correct bot ID ([a2dcaf7](https://github.com/discordplace/discord.place/commit/a2dcaf793eb4632326d2bb98200d73e417ea5004))

## [1.9.0](https://github.com/discordplace/discord.place/compare/client@v1.8.0...client@v1.9.0) (2025-02-04)


### Features

* **reviews:** implement actual pagination functionality ([#161](https://github.com/discordplace/discord.place/issues/161)) ([877e16c](https://github.com/discordplace/discord.place/commit/877e16cec5ee64d33003a6920f1919c2db33fe45))

## [1.8.0](https://github.com/discordplace/discord.place/compare/client-v1.7.0...client@v1.8.0) (2025-02-04)


### Features

* Add initial configuration for commit linting and husky, update license format ([551f0a5](https://github.com/discordplace/discord.place/commit/551f0a5256b924ce2d6baed9bd475db11d1cacb6))
* add most voted badge to bot/server cards based on monthly votes ([#155](https://github.com/discordplace/discord.place/issues/155)) ([8b7f12e](https://github.com/discordplace/discord.place/commit/8b7f12e31e68f3fd4e131d5f3e25bb5379f59abd))
* add snowfall effect to LayoutContent ([53b450f](https://github.com/discordplace/discord.place/commit/53b450f7f1aea2e7dc653135f72bdc7d79b32a69))
* add unique keys for avatars, icons and banners ([#109](https://github.com/discordplace/discord.place/issues/109)) ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* add unique keys for avatars, icons and banners in ImageFromHash components ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* **dashboard/bot-denies:** add restore functionality for bot denies ([137f2db](https://github.com/discordplace/discord.place/commit/137f2dba5faccedf23e3616b4d00963c9c8e26b0))
* **dashboard/sidebar:** add new color options to badges ([2ca0f56](https://github.com/discordplace/discord.place/commit/2ca0f56489f3fde5a789bddf7d8917bc20036b4d))
* **home:** make server card clickable for listed servers ([9577b3e](https://github.com/discordplace/discord.place/commit/9577b3e7245a228c9c350bf3b6ac3576aed26ebf))
* **profile/socials:** update styles ([#158](https://github.com/discordplace/discord.place/issues/158)) ([359831b](https://github.com/discordplace/discord.place/commit/359831bc818538ad650a988c39ae81dfe13e9a58))
* redesign Active Reminders page with expandable details ([#104](https://github.com/discordplace/discord.place/issues/104)) ([c226257](https://github.com/discordplace/discord.place/commit/c226257b13349e4437219774b74ce57788b36af9))
* redesign avatar/icon/banner components logic's ([#106](https://github.com/discordplace/discord.place/issues/106)) ([cfd5344](https://github.com/discordplace/discord.place/commit/cfd53441ee79e26ef4d0ff1f51ccd928630f9135))
* redesign Tooltip usage in premium page ([#102](https://github.com/discordplace/discord.place/issues/102)) ([f191366](https://github.com/discordplace/discord.place/commit/f1913661481fc5cd80b11e39a88d89b24b838460))
* remove snowfall effect ([#153](https://github.com/discordplace/discord.place/issues/153)) ([e8e146d](https://github.com/discordplace/discord.place/commit/e8e146d59d967b507b8220a0be76a0384bffa613))


### Bug Fixes

* adjust max width of container for better layout ([8469430](https://github.com/discordplace/discord.place/commit/84694305eb2f413489b047be5787592b1f2987c9))
* adjust max-width for reminder text in ActiveReminders component ([#110](https://github.com/discordplace/discord.place/issues/110)) ([8fc0c6d](https://github.com/discordplace/discord.place/commit/8fc0c6da39eaf9030738c5883fe62c260a1378bd))
* **Authentication:** delete token cookie on logout ([#123](https://github.com/discordplace/discord.place/issues/123)) ([9083f14](https://github.com/discordplace/discord.place/commit/9083f14e90a45b9d5240d92feb353c330dfad5ed))
* **client/markdown:** allow line breaks in rendered markdown content ([#95](https://github.com/discordplace/discord.place/issues/95)) ([21ec323](https://github.com/discordplace/discord.place/commit/21ec3237f3091dbba8a5435a6eab373caf923fc9))
* **config:** increase bot description max length to 4096 characters ([e35408e](https://github.com/discordplace/discord.place/commit/e35408e32da036026be868b17e9b469d2955f9f2)), closes [#152](https://github.com/discordplace/discord.place/issues/152)
* **config:** update websiteId for analytics ([656a271](https://github.com/discordplace/discord.place/commit/656a2710b29a34dacc0f0fa46c9a43476d043ccc))
* correct hash extraction logic in getHashFromURL function ([#108](https://github.com/discordplace/discord.place/issues/108)) ([ed2c5bc](https://github.com/discordplace/discord.place/commit/ed2c5bc75ffbf484151b153990ece78c6e498b6e))
* **dashboard/sidebar:** remove unnecessary badge count added to bot denies tab name ([37d14bf](https://github.com/discordplace/discord.place/commit/37d14bff1977c3c999a87e7f8437fa9ae487fbc5))
* **dashboard/utils:** remove unnecessary restoreBot function parameter ([1d0681a](https://github.com/discordplace/discord.place/commit/1d0681a01893eb78903c79043885c322998a5539))
* deny dropdown is not working on mobile devices ([42f4882](https://github.com/discordplace/discord.place/commit/42f4882c6d2f5e2e89aca012304d1187b38b67a7))
* **DenyDropdown:** increase z-index ([7621289](https://github.com/discordplace/discord.place/commit/76212894f857db3f91cfef63a3487a8ddcfddb79))
* **ImageFromHash:** show default avatar while current source loading ([#115](https://github.com/discordplace/discord.place/issues/115)) ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* **ImageFromHash:** show default avatar while current source loading to prevent framer motion bugs ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* **pagination:** close input on blur and update page number ([#98](https://github.com/discordplace/discord.place/issues/98)) ([901c182](https://github.com/discordplace/discord.place/commit/901c18217a24cc79483820d1ddf6ea434807f5f4))
* **pagination:** restrict input to numeric characters in pagination input ([66160af](https://github.com/discordplace/discord.place/commit/66160af51f048f88e6d34e79a902ad40283d83ee))
* **pagination:** set input type to text and input mode to numeric for pagination ([7294171](https://github.com/discordplace/discord.place/commit/72941717c2f924345de9e5e1314a700c3c20eaae))
* **servers/monthly-votes-graph:** adjust x-axis range for monthly votes graph ([3954db4](https://github.com/discordplace/discord.place/commit/3954db4dda533d5441077b8bcd7ed93d5c536395))
* **servers/monthly-votes-graph:** update x-axis date format to short month ([caf0e64](https://github.com/discordplace/discord.place/commit/caf0e643a64946c4093d69cb8169fa81792689a8))
* **templates-previews:** use useMemo for performance optimization Members component ([8cc5f63](https://github.com/discordplace/discord.place/commit/8cc5f63ecd5902cc4a56bb2f5f0a40e4255521db))
* **ThemeCard:** update class names to fix pointer events handling ([#117](https://github.com/discordplace/discord.place/issues/117)) ([7762745](https://github.com/discordplace/discord.place/commit/77627450da06ef19354b1a5204716ad3aaa6bbf3))
* update stroke-width to strokeWidth in CollapseIcon components ([7e16434](https://github.com/discordplace/discord.place/commit/7e1643466f64b7761a31fcdd59044fb86c945485))
* use avatar_url instead of avatar in user profile page ([#112](https://github.com/discordplace/discord.place/issues/112)) ([2e056fa](https://github.com/discordplace/discord.place/commit/2e056fa0df34ba599f1f2a511243c565688267aa))
* use theme-based color for Snowfall component in LayoutContent ([3afe142](https://github.com/discordplace/discord.place/commit/3afe1421718392b7ceefab8d88589b1fb09c5605))
* **UserPage:** update avatar URL property to use camelCase ([#118](https://github.com/discordplace/discord.place/issues/118)) ([5ee91b8](https://github.com/discordplace/discord.place/commit/5ee91b83142b1fa7a4ab19b1192f73f9bc41ef0a))
* **UserProfile:** add missing parameters to getHashFromURL function calls ([#120](https://github.com/discordplace/discord.place/issues/120)) ([3caed84](https://github.com/discordplace/discord.place/commit/3caed84e1a9050894febcc8fc8d62911a3e86278))

## [1.7.0](https://github.com/discordplace/discord.place/compare/client@v1.6.0...client@v1.7.0) (2025-01-14)


### Features

* **home:** make server card clickable for listed servers ([9577b3e](https://github.com/discordplace/discord.place/commit/9577b3e7245a228c9c350bf3b6ac3576aed26ebf))
* **profile/socials:** update styles ([#158](https://github.com/discordplace/discord.place/issues/158)) ([359831b](https://github.com/discordplace/discord.place/commit/359831bc818538ad650a988c39ae81dfe13e9a58))


### Bug Fixes

* **servers/monthly-votes-graph:** adjust x-axis range for monthly votes graph ([3954db4](https://github.com/discordplace/discord.place/commit/3954db4dda533d5441077b8bcd7ed93d5c536395))
* **servers/monthly-votes-graph:** update x-axis date format to short month ([caf0e64](https://github.com/discordplace/discord.place/commit/caf0e643a64946c4093d69cb8169fa81792689a8))

## [1.6.0](https://github.com/discordplace/discord.place/compare/client@v1.5.1...client@v1.6.0) (2025-01-07)


### Features

* add most voted badge to bot/server cards based on monthly votes ([#155](https://github.com/discordplace/discord.place/issues/155)) ([8b7f12e](https://github.com/discordplace/discord.place/commit/8b7f12e31e68f3fd4e131d5f3e25bb5379f59abd))
* **dashboard/bot-denies:** add restore functionality for bot denies ([137f2db](https://github.com/discordplace/discord.place/commit/137f2dba5faccedf23e3616b4d00963c9c8e26b0))
* remove snowfall effect ([#153](https://github.com/discordplace/discord.place/issues/153)) ([e8e146d](https://github.com/discordplace/discord.place/commit/e8e146d59d967b507b8220a0be76a0384bffa613))


### Bug Fixes

* **config:** increase bot description max length to 4096 characters ([e35408e](https://github.com/discordplace/discord.place/commit/e35408e32da036026be868b17e9b469d2955f9f2)), closes [#152](https://github.com/discordplace/discord.place/issues/152)
* **dashboard/utils:** remove unnecessary restoreBot function parameter ([1d0681a](https://github.com/discordplace/discord.place/commit/1d0681a01893eb78903c79043885c322998a5539))

## [1.5.1](https://github.com/discordplace/discord.place/compare/client@v1.5.0...client@v1.5.1) (2024-12-21)


### Bug Fixes

* **dashboard/sidebar:** remove unnecessary badge count added to bot denies tab name ([37d14bf](https://github.com/discordplace/discord.place/commit/37d14bff1977c3c999a87e7f8437fa9ae487fbc5))

## [1.5.0](https://github.com/discordplace/discord.place/compare/client@v1.4.0...client@v1.5.0) (2024-12-21)


### Features

* **dashboard/sidebar:** add new color options to badges ([2ca0f56](https://github.com/discordplace/discord.place/commit/2ca0f56489f3fde5a789bddf7d8917bc20036b4d))

## [1.4.0](https://github.com/discordplace/discord.place/compare/client@v1.3.5...client@v1.4.0) (2024-12-17)


### Features

* add snowfall effect to LayoutContent ([53b450f](https://github.com/discordplace/discord.place/commit/53b450f7f1aea2e7dc653135f72bdc7d79b32a69))


### Bug Fixes

* adjust max width of container for better layout ([8469430](https://github.com/discordplace/discord.place/commit/84694305eb2f413489b047be5787592b1f2987c9))
* **templates-previews:** use useMemo for performance optimization Members component ([8cc5f63](https://github.com/discordplace/discord.place/commit/8cc5f63ecd5902cc4a56bb2f5f0a40e4255521db))
* update stroke-width to strokeWidth in CollapseIcon components ([7e16434](https://github.com/discordplace/discord.place/commit/7e1643466f64b7761a31fcdd59044fb86c945485))
* use theme-based color for Snowfall component in LayoutContent ([3afe142](https://github.com/discordplace/discord.place/commit/3afe1421718392b7ceefab8d88589b1fb09c5605))

## [1.3.5](https://github.com/discordplace/discord.place/compare/client@v1.3.4...client@v1.3.5) (2024-11-20)


### Bug Fixes

* **config:** update websiteId for analytics ([656a271](https://github.com/discordplace/discord.place/commit/656a2710b29a34dacc0f0fa46c9a43476d043ccc))

## [1.3.4](https://github.com/discordplace/discord.place/compare/client@v1.3.3...client@v1.3.4) (2024-11-03)


### Bug Fixes

* deny dropdown is not working on mobile devices ([42f4882](https://github.com/discordplace/discord.place/commit/42f4882c6d2f5e2e89aca012304d1187b38b67a7))
* **DenyDropdown:** increase z-index ([7621289](https://github.com/discordplace/discord.place/commit/76212894f857db3f91cfef63a3487a8ddcfddb79))

## [1.3.3](https://github.com/discordplace/discord.place/compare/client@v1.3.2...client@v1.3.3) (2024-11-01)


### Bug Fixes

* **Authentication:** delete token cookie on logout ([#123](https://github.com/discordplace/discord.place/issues/123)) ([9083f14](https://github.com/discordplace/discord.place/commit/9083f14e90a45b9d5240d92feb353c330dfad5ed))
* **UserProfile:** add missing parameters to getHashFromURL function calls ([#120](https://github.com/discordplace/discord.place/issues/120)) ([3caed84](https://github.com/discordplace/discord.place/commit/3caed84e1a9050894febcc8fc8d62911a3e86278))

## [1.3.2](https://github.com/discordplace/discord.place/compare/client@v1.3.1...client@v1.3.2) (2024-10-27)


### Bug Fixes

* **ImageFromHash:** show default avatar while current source loading ([#115](https://github.com/discordplace/discord.place/issues/115)) ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* **ImageFromHash:** show default avatar while current source loading to prevent framer motion bugs ([84fc408](https://github.com/discordplace/discord.place/commit/84fc408e5717f3cbfed56af1343ee2b76610bb14))
* **ThemeCard:** update class names to fix pointer events handling ([#117](https://github.com/discordplace/discord.place/issues/117)) ([7762745](https://github.com/discordplace/discord.place/commit/77627450da06ef19354b1a5204716ad3aaa6bbf3))
* use avatar_url instead of avatar in user profile page ([#112](https://github.com/discordplace/discord.place/issues/112)) ([2e056fa](https://github.com/discordplace/discord.place/commit/2e056fa0df34ba599f1f2a511243c565688267aa))
* **UserPage:** update avatar URL property to use camelCase ([#118](https://github.com/discordplace/discord.place/issues/118)) ([5ee91b8](https://github.com/discordplace/discord.place/commit/5ee91b83142b1fa7a4ab19b1192f73f9bc41ef0a))

## [1.3.1](https://github.com/discordplace/discord.place/compare/client@v1.3.0...client@v1.3.1) (2024-10-25)


### Bug Fixes

* adjust max-width for reminder text in ActiveReminders component ([#110](https://github.com/discordplace/discord.place/issues/110)) ([8fc0c6d](https://github.com/discordplace/discord.place/commit/8fc0c6da39eaf9030738c5883fe62c260a1378bd))

## [1.3.0](https://github.com/discordplace/discord.place/compare/client@v1.2.0...client@v1.3.0) (2024-10-25)


### Features

* add unique keys for avatars, icons and banners ([#109](https://github.com/discordplace/discord.place/issues/109)) ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* add unique keys for avatars, icons and banners in ImageFromHash components ([9caca83](https://github.com/discordplace/discord.place/commit/9caca8354b0571d345753838ed21f6b1e24deb9e))
* redesign avatar/icon/banner components logic's ([#106](https://github.com/discordplace/discord.place/issues/106)) ([cfd5344](https://github.com/discordplace/discord.place/commit/cfd53441ee79e26ef4d0ff1f51ccd928630f9135))


### Bug Fixes

* correct hash extraction logic in getHashFromURL function ([#108](https://github.com/discordplace/discord.place/issues/108)) ([ed2c5bc](https://github.com/discordplace/discord.place/commit/ed2c5bc75ffbf484151b153990ece78c6e498b6e))

## [1.2.0](https://github.com/discordplace/discord.place/compare/client@v1.1.3...client@v1.2.0) (2024-10-24)


### Features

* redesign Active Reminders page with expandable details ([#104](https://github.com/discordplace/discord.place/issues/104)) ([c226257](https://github.com/discordplace/discord.place/commit/c226257b13349e4437219774b74ce57788b36af9))
* redesign Tooltip usage in premium page ([#102](https://github.com/discordplace/discord.place/issues/102)) ([f191366](https://github.com/discordplace/discord.place/commit/f1913661481fc5cd80b11e39a88d89b24b838460))

## [1.1.3](https://github.com/discordplace/discord.place/compare/client@v1.1.2...client@v1.1.3) (2024-10-24)


### Bug Fixes

* **pagination:** close input on blur and update page number ([#98](https://github.com/discordplace/discord.place/issues/98)) ([901c182](https://github.com/discordplace/discord.place/commit/901c18217a24cc79483820d1ddf6ea434807f5f4))

## [1.1.2](https://github.com/discordplace/discord.place/compare/client@v1.1.1...client@v1.1.2) (2024-10-23)


### Bug Fixes

* **pagination:** restrict input to numeric characters in pagination input ([66160af](https://github.com/discordplace/discord.place/commit/66160af51f048f88e6d34e79a902ad40283d83ee))
* **pagination:** set input type to text and input mode to numeric for pagination ([7294171](https://github.com/discordplace/discord.place/commit/72941717c2f924345de9e5e1314a700c3c20eaae))

## [1.1.1](https://github.com/discordplace/discord.place/compare/client@v1.1.0...client@v1.1.1) (2024-10-23)


### Bug Fixes

* **client/markdown:** allow line breaks in rendered markdown content ([#95](https://github.com/discordplace/discord.place/issues/95)) ([21ec323](https://github.com/discordplace/discord.place/commit/21ec3237f3091dbba8a5435a6eab373caf923fc9))

## [1.1.0](https://github.com/discordplace/discord.place/compare/client-v1.0.0...client@v1.1.0) (2024-10-22)


### Features

* Add initial configuration for commit linting and husky, update license format ([551f0a5](https://github.com/discordplace/discord.place/commit/551f0a5256b924ce2d6baed9bd475db11d1cacb6))
