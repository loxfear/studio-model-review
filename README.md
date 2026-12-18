# Studio Model Review

[Open the live library](https://loxfear.github.io/studio-model-review/) · [Release and recovery guide](HANDOVER.md) · [Agent instructions](AGENTS.md)

This public repository is the static GitHub Pages deployment of Studio. It contains the library, interactive 3D viewers, thumbnails, offline worker and installable app manifest. Models and rendering code are embedded in the HTML. There is no npm project or backend here.

**For development**, open [Studio](https://github.com/loxfear/Studio) with an authorized account. Start with its README.md, HANDOVER.md and AGENTS.md. A 404 may mean you need access. Changes to a generated viewer will be overwritten by the next build.

## Run this checkout independently

From the repository root with Python 3 installed, run the following in a terminal.

~~~sh
python3 -m http.server 8080 --bind 127.0.0.1
~~~

On Windows use py -3 in place of python3. Open [localhost](http://localhost:8080/) in a fresh browser profile. Use the hostname localhost so the offline worker registers. Stop the server with Ctrl+C. A local preview has separate storage from the live site.

## Review a model

Open a card, orbit and zoom, inspect stages and wireframe, and try the controls where available. Use Notes to pin feedback or draw over a saved view. Export JSON to preserve full drawings. Copy notes simplifies drawings for chat. Treat exported files and review links as private feedback.

Notes live in browser storage on this deployment. Export them per model and device before clearing site data, moving domains or replacing an installation. A Git clone does not contain your notes.
