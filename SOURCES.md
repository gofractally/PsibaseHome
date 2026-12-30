# Files copied in

The kit builds this app from this repository alone: a script of the page may
import only files under `ui/` and the few libraries the kit holds. So the files
below, which Home used to reach by a path into psibase's tree, are carried
here as copies.

Nothing holds a copy equal to its origin yet. Until something does, a change
at the origin has to be brought over by hand. The sha256 is the origin file's
at the commit named: a copy marked "as it is" has the same sha256.

- psibase: commit `6ee5b2310563b0068f1a139cd0c7900dbaed85e9`
- psio (psibase's `external/psio`): commit `c9504032f069cdb49c6d6b7f6cf6a7add4a0413d`

| File here | Origin | sha256 of the origin file | Changed |
|---|---|---|---|
| `tests/data/checkers.json` | psibase doc/consensus/vectors/checkers.json | `d3aaa7df8615b77ff52b8fff928e7b57aa0f4f367a4f288b3a9412f080e6c0dd` | as it is |
| `tests/data/message-envelope.hex` | psibase rust/psibase_client_plugin/tests/data/message-envelope.hex | `aa714721efd8b06fc66f22dfef51976502ef7cbfe384c462a23f905d4490783c` | as it is |
| `ui/common/account-number.ts` | psibase packages/user/CommonApi/common/packages/common-lib/src/account-number.ts | `1802344d0fb39500382f0743574f06718ccce89d16159611e526414749617f53` | the import of shared-ui/lib names ../shared/lib |
| `ui/common/quiet-field.ts` | psibase packages/user/CommonApi/common/packages/common-lib/src/quiet-field.ts | `bfec855cf3079d0b57f97b308de5763c732b9d93177aceb4e2427c8cc4315723` | as it is |
| `ui/common/settings.ts` | psibase packages/user/CommonApi/common/packages/common-lib/src/settings.ts | `f15cd59e79a1407d0feb59953808daa002e476306566a2a9953ff672823b85e9` | as it is |
| `ui/psibase/apps.json` | psibase rust/psibase_client_plugin/apps.txt | `7639f53adc1720e764a511d4f030692f419fb3ad92098f6ae551d0001586d2c4` | the same text, as one JSON string |
| `ui/psio/compress-name.ts` | psio js/src/compress-name.ts | `f3635dc6e13ad87c1474699a5af77353bd3d48ed2d39db111fe87dbb664e70f5` | import lines without the .js ending |
| `ui/psio/format.ts` | psio js/src/format.ts | `985f260c31e7c431ed6f378e4b57d4c2cddb65ddb4d4bbd1942c42c496d29472` | as it is |
| `ui/psio/graphql-parser.ts` | psio js/src/graphql-parser.ts | `1a61a032e9bd9c22f160742370e183faba4b55c9b1c5685ebc46b04589dfd3c4` | as it is |
| `ui/psio/hex.ts` | psio js/src/hex.ts | `307772786bdcffee439299ad30cd7bf41fc2b3091c45aa3c264759523e0a82b4` | import lines without the .js ending |
| `ui/psio/index.ts` | psio js/src/index.ts | `a30614d0b4d248b2992c55d3bfbcb5177bca8efe2afd26f4c5a6ef09dd3778c0` | import lines without the .js ending |
| `ui/psio/method-model.ts` | psio js/src/method-model.ts | `3f512ca2a57c5474ba934312d9c4edf232f99eaa3caae3ee5133128a30517ef3` | as it is |
| `ui/psio/pjson.ts` | psio js/src/pjson.ts | `17c0f576de0ac420414d6e0ce8bbc0e0176152614bc7ebc621466c9b5be6eb52` | import lines without the .js ending |
| `ui/psio/pql-artifact.ts` | psio js/src/pql-artifact.ts | `413565b2708233a25141744bba1fcd23d4b4a40435b1cc29d1b66459e67c20d6` | import lines without the .js ending |
| `ui/psio/pql-client.ts` | psio js/src/pql-client.ts | `c6462736341b138aa16cb8643106ebb1aa7421f3acaffad5116ac6ad4fccec54` | import lines without the .js ending |
| `ui/psio/pql-errors.ts` | psio js/src/pql-errors.ts | `5789c04fff3f08d2d320bfe75bb19621954e463baf7de7c39d26c7aa39cf712b` | as it is |
| `ui/psio/pql-introspection.ts` | psio js/src/pql-introspection.ts | `6bc95d35e64861ea2d36e97a0fb8ac74febb936db3cb35fc303b0478a3b8c3c4` | import lines without the .js ending |
| `ui/psio/pql-prepared.ts` | psio js/src/pql-prepared.ts | `b3233aac3952288f63c9dd25ee84148f8e51b94d666e32fdaa33e11f42c850d9` | import lines without the .js ending |
| `ui/psio/pql-runtime.ts` | psio js/src/pql-runtime.ts | `f82317a57d872d1b08f8dc44b1ea4878aafde5718be72a1a9d840c29d6f648f3` | import lines without the .js ending |
| `ui/psio/pql-text.ts` | psio js/src/pql-text.ts | `22982502d9e31696a285eefcb1309217c7880995d89f1d5ad5aed4bdef5da92f` | import lines without the .js ending |
| `ui/psio/pql-typed.ts` | psio js/src/pql-typed.ts | `3dd3289ef4bdeb29c8e17db649eab045c906f4191528afbe85ed6ae1e53fa750` | import lines without the .js ending |
| `ui/psio/pql-wire.ts` | psio js/src/pql-wire.ts | `5db33c154c6b355ec506a08a0659775bbb81b4232d476df0576248c85357fe9a` | import lines without the .js ending |
| `ui/psio/pql.ts` | psio js/src/pql.ts | `d398debb3716f170feb7919df830aba0a62df834984ee8d4c0185740cfd9541a` | import lines without the .js ending |
| `ui/psio/pssz-core.ts` | psio js/src/pssz-core.ts | `94ae8b772884dd60a0a527e92cae9a81561f869e7c418a4489b0aebe981c2165` | import lines without the .js ending |
| `ui/psio/pssz-evolve.ts` | psio js/src/pssz-evolve.ts | `8b2d295467c965ad40162a1888ba5068f03e7a3d9d7e7f3a04e22f87a5ac3b5e` | import lines without the .js ending |
| `ui/psio/pssz-json.ts` | psio js/src/pssz-json.ts | `5cc8e70db0947f9fbe344349fc70db6239a14a0af43f6a89e4c4f53a3d1d6a7d` | import lines without the .js ending |
| `ui/psio/pssz-key.ts` | psio js/src/pssz-key.ts | `f891ec9950202290927a50808c01ad454b5c9375ecadb997ce2c17de62998ddd` | import lines without the .js ending |
| `ui/psio/pssz-transcode.ts` | psio js/src/pssz-transcode.ts | `caec0d1009a00684ae1655e5138b94024d2dbd3f24cbfe865678cac0d3c3cfed` | import lines without the .js ending |
| `ui/psio/pssz-view.ts` | psio js/src/pssz-view.ts | `d0c90c079bf3a5ab144a34d9df7de1e6424731ba0eab32faa31ca281e648a3a7` | import lines without the .js ending |
| `ui/psio/pssz.ts` | psio js/src/pssz.ts | `e529f779e3806aa0e391fa0645ce5b27143df49eae631c4b188847ac35171240` | import lines without the .js ending |
| `ui/psio/time.ts` | psio js/src/time.ts | `2fcf5a774d1feefa4f9920772c0118a4e7b6db8ff7864474289f734f7ffebddd` | import lines without the .js ending |
| `ui/psio/types.ts` | psio js/src/types.ts | `1758dc95e67ffcf85be2c04a45fd176a0fc5c49c1ed6a7aedefcd9d7728cb75c` | import lines without the .js ending |
| `ui/psio/wit.ts` | psio js/src/wit.ts | `0a375e2722ecee4128973f715d4e3ce7d6cb83043f0f0aa42bed2e63cc84e5d2` | import lines without the .js ending |
| `ui/psio/xxh3.ts` | psio js/src/xxh3.ts | `633a112a0750b67174587b1fbd9a5ded10006587c3b756ab863596f085e2f7de` | as it is |
| `ui/shared/lib/account-codec.ts` | psibase packages/shared-ui/lib/account-codec.ts | `81b27f081131d3008a489fcb535933256790f6f9734d47de4ba68e79682e1aeb` | as it is |
| `ui/shared/lib/account-form.ts` | psibase packages/shared-ui/lib/account-form.ts | `cb025fdca71cb54e916e8f27c84836f990bff48e3249f1e28087a22b0e38ca33` | as it is |
| `ui/shared/lib/account-model.ts` | psibase packages/shared-ui/lib/account-model.ts | `f7f3a0e2fa61e5b95f61c1db60476aa783da3044d278e372b2a812390371e62d` | as it is |
| `ui/shared/lib/account-resolver.ts` | psibase packages/shared-ui/lib/account-resolver.ts | `4460239e3389995146926770af7b14f53b169026b52c355ce629b9947bf1f788` | as it is |
| `ui/src/queries/appstore/schema.bin` | psibase packages/user/AppStore/client-plugin/api/schema.bin | `fe4d535e1c4939c3d4838aa1484a62fcbd28c2a0fde251dd38ad1ec567213dcc` | as it is |
| `ui/src/queries/profiles/schema.bin` | psibase packages/user/Profiles/client-plugin/api/schema.bin | `a997c5dcd9c2369e2cf0ca31b89159bc046712e8bdf4113920e25118b3a6b4fc` | as it is |
