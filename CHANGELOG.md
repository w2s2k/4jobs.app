### 0.2.0 (2019-07-17)

##### New Features

* **Search Wizard:**
  *   add Search Hit component ([304ddb9b](https://github.com/w2s2k/4jobs.app/commit/304ddb9b5dedc132caa6d3ed9909d8185be7a117))
  *  add new component react-instantsearch wizard ([c27e909f](https://github.com/w2s2k/4jobs.app/commit/c27e909f5fda29aa40a407124d592ccf3952b2a9))
* **Search Hit:**  add new hit component ([d14bd9f9](https://github.com/w2s2k/4jobs.app/commit/d14bd9f908e15834764b01b833d74d072dcd0fe8))
* **Search Page:**
  *  add on esc keypress close search ([f97ddcbc](https://github.com/w2s2k/4jobs.app/commit/f97ddcbc0747dbfad866933111ac3231e08287a7))
  *  add new component with Search Wizard ([020572ea](https://github.com/w2s2k/4jobs.app/commit/020572ea290e5fb1d86fe7a7abdde4ae8dfe8e84))
* **Url Sync:**  add new component ([22c1334e](https://github.com/w2s2k/4jobs.app/commit/22c1334e7559e2afa7d2302c91d6f01f556333f4))
* **Search Box:**  add new component connectSearchBox algolia ([7a3a3bb0](https://github.com/w2s2k/4jobs.app/commit/7a3a3bb0646a4d77b02a7050f52fc949477673f2))
* **App Shell:**  add routes action on toolbar ([b74f5555](https://github.com/w2s2k/4jobs.app/commit/b74f555552491b9f2e9bc81f421a36631160f862))
* **Tool Bar:**  add new dynamic toolbar ([2b0b0f97](https://github.com/w2s2k/4jobs.app/commit/2b0b0f97ac39cc9337d2d0ad0c46a4ccb5e423b7))
* **App Bar:**  add new component ([e74e2174](https://github.com/w2s2k/4jobs.app/commit/e74e21742449a6bd37bcf9b3baf09949b267f13c))
* **Grid:**  add new component FullGrid ([5ec1d69e](https://github.com/w2s2k/4jobs.app/commit/5ec1d69e988317a335f6fe6cb7430e46a771e111))
* **Button:**  add new component ([911fad45](https://github.com/w2s2k/4jobs.app/commit/911fad453d61b190e3d22fa65e1b317610c55737))
* **Search Bar:**  add new component ([669b8d87](https://github.com/w2s2k/4jobs.app/commit/669b8d87ad3aec52118296685227cb276cdc2f47))
* **Landing Page:**  add nav bar ([6e5d8d71](https://github.com/w2s2k/4jobs.app/commit/6e5d8d719a846cf7220e743477a7c45b89f045a7))
* **Firebase:**  add firebase config data ([3aa4f8a3](https://github.com/w2s2k/4jobs.app/commit/3aa4f8a36f86de7ca4779619fc29d3389afc7045))

##### Bug Fixes

* **Search Page:**  remove not found import ([be94b815](https://github.com/w2s2k/4jobs.app/commit/be94b81515aa478d09870c783857708728eb7125))
* **App Bar:**  fix padding and content distant ([864d2932](https://github.com/w2s2k/4jobs.app/commit/864d29327596800849efa60af33660baa52a4026))
* **Search Box:**
  *  add 20px padding to Appbar &  input center  min-width: 640px ([51c552aa](https://github.com/w2s2k/4jobs.app/commit/51c552aa11618dc5c4f7cfc866ce2e22ed005910))
  *  change font size by breackpoint & change placeholder ([ab99fd29](https://github.com/w2s2k/4jobs.app/commit/ab99fd29c772a9d350f56483509d0d0f7aed693d))
  *  auto complete ([a16ca532](https://github.com/w2s2k/4jobs.app/commit/a16ca532dd0b1d263d6bb1e29ba1867fed3dcb47))
  *  remove extra search close button ([c5f661df](https://github.com/w2s2k/4jobs.app/commit/c5f661df0291388732475b4bb24a693721a04264))
  *  add auto focus ([6d2305d9](https://github.com/w2s2k/4jobs.app/commit/6d2305d9d723e6ed9d8af763d3484a54d3b243f7))
  *   change search input size and margin ([0b006435](https://github.com/w2s2k/4jobs.app/commit/0b00643567c059cf46b607a2c7f2972a249eaa3a))

##### Refactors

* **Containers:**   AppShell uses container, merge with routes ([032f2213](https://github.com/w2s2k/4jobs.app/commit/032f22133e3b85dbdfb15a12a27757511bb655b1))
* **Routes:**
  *   deprecated, now use just containers ([105ec840](https://github.com/w2s2k/4jobs.app/commit/105ec840cdda49309c3b4370bf1069be9d90d70d))
  *  change routes folder structure ([00f34992](https://github.com/w2s2k/4jobs.app/commit/00f34992bf079f41c6fb653873d7db5e99bb53f9))
  *  change routes structure ([1025c3a7](https://github.com/w2s2k/4jobs.app/commit/1025c3a7464405b6216daa7c2e37d8fcd7571237))
* **Discover:**  rename from Search Page ([e5f54e42](https://github.com/w2s2k/4jobs.app/commit/e5f54e42a09cb4bf93752c2362aa83f7d204fbd3))
* **Search Page:**
  *  change name to Discover ([5e0a1a64](https://github.com/w2s2k/4jobs.app/commit/5e0a1a645ab87d2a2f8a7493a9ec9dcd7cbe913b))
  *  remove unused lines ([d26337bf](https://github.com/w2s2k/4jobs.app/commit/d26337bf7601bf85cbfe2bb733db902c99cd1fb3))
* **Portal:**  renamed from Search Page ([4325724b](https://github.com/w2s2k/4jobs.app/commit/4325724b2384ebdd74dbf3d74e48c5936942d7ec))
* **Landing Page:**
  *  name change to Portal ([2da76982](https://github.com/w2s2k/4jobs.app/commit/2da769823df1a52eccc4a2ac470f9668257a42cc))
  *  remove APP from tittle ([1d7a8e54](https://github.com/w2s2k/4jobs.app/commit/1d7a8e549bd1b5a403dfd8d477afaf99ec973726))
  *  remove unused Logo ([2fc7c5f6](https://github.com/w2s2k/4jobs.app/commit/2fc7c5f65be2aaa7b8295710a22bd82710ee4d87))
* **Search Box:**
  *  remove unused style.css ([8b406b87](https://github.com/w2s2k/4jobs.app/commit/8b406b87d9248327e8d513c18aca661817ab6085))
  *  change to an Appbar component ([0a0c23b5](https://github.com/w2s2k/4jobs.app/commit/0a0c23b5c5e2d58ccf126e52fcb3b3ea93d9224e))
* **Search Wizard:**
  *  remove unused lines ([e99d5d54](https://github.com/w2s2k/4jobs.app/commit/e99d5d5439b5b4f7e366db8302e9e7e3707223a0))
  *  receive translations props ([0cb04f40](https://github.com/w2s2k/4jobs.app/commit/0cb04f40061ae75d819b62ea82bce4d7a1d26387))
* **Instant Search:**  change the index naem ([0c41faf8](https://github.com/w2s2k/4jobs.app/commit/0c41faf8a606278e8a96f531c2a6aff485dd395b))
* **App Shell:**
  *  change routes actions to native actions list ([cfd78011](https://github.com/w2s2k/4jobs.app/commit/cfd7801109b25cacdf197fe65af713a13c218a37))
  *  add mui provider & App Bar component ([855106a6](https://github.com/w2s2k/4jobs.app/commit/855106a618035269b70ac5a81b5d3c494033c668))
* **App Bar:**  add new component ToolBar ([a2404027](https://github.com/w2s2k/4jobs.app/commit/a2404027b09af4c27c38071dba739e84a66bb677))
* **App:**  remove mui provider add theme and logo to AppShell props ([225c34eb](https://github.com/w2s2k/4jobs.app/commit/225c34eb134398b90e0bcd8e8dbefd6f1d90993a))

##### Code Style Changes

* **Search Box:**  remove text align style ([e71451ed](https://github.com/w2s2k/4jobs.app/commit/e71451ed4c3e3479c77c030a1292d31e9c3a6272))
* **Search Wizard:**  fix content margin ([4fa6495f](https://github.com/w2s2k/4jobs.app/commit/4fa6495f1000147128d52d452d62025ba9e5ccc9))
* **App Bar:**  add margin bottom ([ad7e3488](https://github.com/w2s2k/4jobs.app/commit/ad7e34887bf089cd888a6d88eb2d26462ecdbaa4))
* **Landing Page:**  change layout ([39c07e44](https://github.com/w2s2k/4jobs.app/commit/39c07e442d692e687f2bffbe84d9e694d8f8e08e))

### 0.1.0 (2019-07-07)

##### New Features

* **App:**
  *  add realfavicongenerator package ([8acbdb1c](https://github.com/w2s2k/4jobs.app/commit/8acbdb1ce687072d1cec25df902468926c7643af))
  *  add view port metadata ([3af6166e](https://github.com/w2s2k/4jobs.app/commit/3af6166eae469e15e83983cc15003b9eb42af7af))
* **Logo:**  add random logo ([f263aeaa](https://github.com/w2s2k/4jobs.app/commit/f263aeaa61249a482652cc366f43ccb48b56e45f))
* **Landing Page:**  add landing page container ([54803e0e](https://github.com/w2s2k/4jobs.app/commit/54803e0ecd51bfe1361b97bef75342416136d1d7))
* **BGImage:**  add full background image component ([0dd1641e](https://github.com/w2s2k/4jobs.app/commit/0dd1641e640835ad910a833308d717e0dc21c84f))

##### Refactors

* **App Shell:**  add exact to route object ([e908d6d4](https://github.com/w2s2k/4jobs.app/commit/e908d6d43d1a20e7304820f283128cb757f8e9fc))
* **app structure:**  change folders structure ([0aac403b](https://github.com/w2s2k/4jobs.app/commit/0aac403b6c968b7495be12b11ee220c70d1c364c))

