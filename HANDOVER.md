# Viewer handover

## Ownership and deployment

GitHub Pages serves the root of main at [Studio Model Review](https://loxfear.github.io/studio-model-review/). The library is index.html. Each model slug has an HTML viewer and PNG card. app.webmanifest and studio icons support installation. sw.js caches the published set under a revision from version.json. Preserve .nojekyll. The three Markdown guides are maintained in this repo and survive normal regeneration.

The [private Studio repository](https://github.com/loxfear/Studio) owns editable models, renderer templates, tests, npm dependencies and the publisher. This repository alone can run the shipped site and recover an earlier release. To regenerate it, obtain source access and use Git, Node.js 24 and npm. No production credentials are needed to build locally.

## Prepare a development workspace

Example layout for macOS or Linux. Run in an empty parent directory. If already cloned, use the actual paths and filenames. Directory case matters on some filesystems.

~~~sh
git clone https://github.com/loxfear/Studio.git studio
git clone https://github.com/loxfear/studio-model-review.git studio-model-review
cd studio
git status -sb
git -C ../studio-model-review status -sb
npm ci
~~~

Open **studio** as the development project. If an agent can list files but cannot read them, check the project folder and local file permissions. Attaching the source guides allows a documentation review but does not grant filesystem access.

## Make and test changes

| Change | Edit in studio |
| --- | --- |
| Models and stages | collection.ts and its recipe imports, coach.ts for Vela |
| Library cards and revisions | catalog.mjs and webapp thumbnails |
| Camera and renderer | camera.js, viewer-page.mjs, coach.template |
| Notes and drawing | notes.js, notes.ui, drawing.js |
| Offline behavior and distribution | webapp/head.html, webapp/sw.js, pages.mjs |

For one asset, run npm run engine:build -- linden with the desired slug. Update its card revision and thumbnail for a release. Shared viewer changes require rebuilding all viewers. From the source root run the following for a full release check.

~~~sh
npm run build:collection
npm run engine:check
npm test
npm run preview:site
node viewer-smoke.cjs .studio/site
~~~

Open [the smoke test](http://localhost:49986/studio-model-review/) within 30 seconds in a disposable browser profile. The harness changes favorites, notes and offline caches. Expect a passed result and exit code zero. Inspect the changed asset visually. Check touch gestures on a phone, drawing, note export, offline reopen and updates. A full rebuild can change embedded viewer code even when model hashes stay constant.

## Publish an approved release

1. Commit and review source changes first. Record the source commit with git rev-parse HEAD. Verify the sibling checkout has a clean working tree on main and the intended public origin. Stop if it contains unrelated changes.
2. Run these commands from studio. The explicit destination matters because the historical default assumes a different workspace layout.

~~~sh
git -C ../studio-model-review pull --ff-only
node pages.mjs ../studio-model-review
git -C ../studio-model-review status --short
git -C ../studio-model-review diff --stat
node viewer-smoke.cjs ../studio-model-review
~~~

3. Repeat the browser check. Review the changed file list including untracked files. Remove retired generated pages and thumbnails individually after review. The generator does not prune them. Verify every embedded model and reference is cleared for public release. The generator treats Spruce specially and other concept sheets may remain embedded.
4. Only after approval, stage the reviewed generated files in the deployment checkout. The following example assumes all tracked modifications have been reviewed. Add any new model HTML and PNG explicitly with git add before committing.

~~~sh
cd ../studio-model-review
git add -u
git diff --cached --stat
git commit -m "Publish reviewed Studio build"
git push origin main
~~~

Include the source commit in the release record. Never push the private source repository to this remote. A documentation-only change requires no regeneration or revision bump.

## Verify and recover

Compare the local version.json with the [live revision](https://loxfear.github.io/studio-model-review/version.json) after Pages finishes. Check that index.html and a model response contain the same revision literal. Verify the live library in a fresh profile and reopen an existing installation online. Finish any draft before choosing Update Studio.

If clients are stale, check the deployment status, revision and complete asset list. A missing file or mixed HTML revisions can prevent worker installation. Preserve notes before any browser reset. To undo a bad release, revert the identified deployment commit on a clean branch, review the complete diff, test again and push the approved revert to main. Also fix or revert the source change before regenerating. Reverting a public release cannot recall files already downloaded.
