# NewDirec four-tool application

Open the root-level `newdirec-tests.html` code file in Cursor. Run it with the same working HTML preview workflow as the individual demos; no local server or build is needed.

The four top tabs load these files directly:

- `NewDirec Set/01-phylogenetic-tree.html`
- `NewDirec Set/02-mutation-inheritance-matrix.html`
- `NewDirec Set/03-genomic-atlas.html`
- `NewDirec Set/04-molecular-explorer.html`

There is no Müller tab, population module or copied module code. The existing individual files and previous launchers are unchanged. The user's local deletion of the NewDirec Müller file is preserved and not included in this launcher PR.

## Saved edits and state

Save a change in an individual source file, then select its tab and click **Reload current view**. The launcher loads that saved file again, so its latest code appears without copying or rebuilding. This resets only that module. It is not an automatic filesystem watcher. Refreshing the entire application resets all tabs.

Each module loads on first visit and stays mounted at real layout dimensions. Switching tabs preserves selections, camera positions and scroll. Hidden animations may continue running. The tools retain separate local demo data; this shell does not synchronize clone selection or invent a shared identity.

Use **Open individually** to run the current tool separately. Arrow Left/Right and Home/End navigate the focused tab list. URL fragments `#lineage`, `#mutations`, `#genomics` and `#molecule` open a particular tab and support browser Back/Forward.

## Manual checks before merging

1. Open `newdirec-tests.html` in Cursor and run its HTML preview.
2. Visit all four tabs and confirm each visualization and its math panel are present.
3. Change a matrix sample or molecular representation, switch away and back, and confirm the selection remains.
4. Try **Reload current view** and **Open individually**. If you later edit a source file, save it and reload its tab to see the update.

The preview must allow JavaScript, local HTML frames, CDN internet access and WebGL for the genomic/molecular viewers. If it blocks frames, the shell cannot bypass that restriction; use the individual files. A frame's page-load status does not guarantee its external libraries are ready: each module shows its own readiness/error message.

All biological values are invented demonstrations, not patient data, predictions or uncertainty estimates.
