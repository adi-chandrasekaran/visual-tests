# Enhanced tests 2 — integrated application

Open the root-level `enhanced-tests-2.html` code file in Cursor and run with your established HTML preview workflow. This launcher depends on the separate Enhanced tests 2 module PR. It does not replace either older launcher. No localhost, npm or build step is required; the preview must permit local HTML frames, JavaScript modules, internet/CDN access and WebGL.

## Introduction and shared selection

The front page identifies BC-DEMO-01, its fictional breast epithelial tumour context, BC-00 founder, three descendants, parent links, colours and T0–T3 availability. Six tool tabs appear at the top alongside Introduction. The front page explains fixed records, visual interpolation, separate genomic/time axes and the absence of biological prediction or uncertainty displays.

Clone, observation, parent navigation and comparison controls are shared across the launcher and all loaded modules. Selecting inside a module updates the common context. Unknown clone IDs are sanitized. Missing pre-emergence records remain missing. Hidden-module observation playback is paused; their WebGL render loops can continue. Modules load lazily and retain local controls/camera state when merely switching tabs. A shared selection change intentionally updates the selected records.

The genomic atlas's protein-residue action opens the molecular tab at its supplied SYN-P1 residue. Individual-run links preserve clone/time/comparison context in URL parameters. Standalone files still work without the launcher.

## Saved file changes

Each frame references its actual HTML file in `Enhanced tests 2/`; no module source is copied into the application. Save an individual HTML file, then click **Reload current saved file**. The current view reloads and receives the shared selection; unrelated tabs retain their local state. Refresh the complete application after editing shared JS/CSS assets so all modules load the new shared version. There is no filesystem watcher.

Keep the folder/file paths unchanged, or update the launcher references. JavaScript postMessage communication checks the sender against known iframe WindowProxy objects plus dataset/message types; it does not rely on file:// frames sharing an origin. Frame document-load labels deliberately do not claim the asynchronous libraries are ready; each module reports its own renderer status.

## Manual test route

1. Open the new launcher in Cursor. Start on Introduction and check the clone identity/lineage.
2. Click **Explore BC-03 vs BC-01**. Inspect their common ancestor and time-dependent rings.
3. Visit Cellular and Molecular: the same clone, time and comparison should be selected.
4. Change the observation inside any module, then switch tabs; the top controls and other modules should agree. T0 with BC-03 should show No record.
5. Use Genomics, choose DEMO-V3, and click **Inspect linked protein residue**. Molecular should select residue 112 without changing the clone identity.
6. Change a local control, switch away/back, then reload only that module. Other loaded tabs should retain their own local controls.
7. Run any individual file directly or use **Open individually**. Arrow keys/Home/End navigate the tab bar; fragments such as `#genomics` deep-link to a module.

PR 2 changes only this new launcher and this document. No individual Enhanced tests 2 file is changed by the integration PR. Merge the module PR first, then this launcher PR, after testing both together locally. Nothing is auto-merged.
