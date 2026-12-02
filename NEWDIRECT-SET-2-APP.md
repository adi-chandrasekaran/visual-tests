# NewDirect Set 2 application

Open the root-level `newdirect-tests-2.html` code file in Cursor, then run it with the same working HTML preview workflow. No localhost server, installation or build is required.

## Front page and tabs

The default **Clone identity** tab introduces fictional BC-DEMO-01 v1: the BC-00 founder profile, clone ancestry diagram, consistent colours, emergence snapshots and inherited marker sets. It summarizes the identity rather than calculating new biology. Four tool cards and the four top tool tabs open the full explorers:

- Phylogenetic tree → `NewDirect Set 2/01-phylogenetic-tree.html`
- Mutation inheritance matrix → `NewDirect Set 2/02-mutation-inheritance-matrix.html`
- Genomic atlas → `NewDirect Set 2/03-genomic-atlas.html`
- Molecular explorer → `NewDirect Set 2/04-molecular-explorer.html`

No Müller plot is included. The four source files, their math panels, original controls and individual run paths are unchanged. Previous launchers are also unchanged.

## Source changes and retained state

Each tab loads its own folder's saved HTML file directly, not a copied implementation. After editing a source file, save it and click **Reload current view** in that integrated tab. This reads the saved file again and resets that tool to its default context/view; other loaded tabs retain state. Refreshing the whole application resets all tabs. There is no filesystem watcher.

The front-page identity summary is introductory reference content for BC-DEMO-01 v1, not a live data inspector. If the identity specification itself changes in the future, revise that explanatory summary too; tool-code changes appear directly through their source-backed tabs.

Tools load only when first visited and remain mounted at real layout dimensions. Tab switching retains each tool's selections, camera and scroll. Each tool has its own clone and observation controls; selections are not globally synchronized. Changing those controls inside a tool reloads that tool as before. Hidden animations can continue after switching away.

**Open individually** runs the selected source separately. On the front page this link is hidden and the reload button is disabled. Keyboard Left/Right, Home and End navigate the top tab list. URL fragments `#home`, `#lineage`, `#mutations`, `#genomics`, `#molecule` support direct navigation and browser Back/Forward.

## Manual checks before merging

1. Run `newdirect-tests-2.html` in Cursor. Confirm that the identity front page appears first and that there are four tool tabs beside it.
2. Open each tool and confirm its visualization, identity controls and math panels are present.
3. Select BC-03/T3 in a tool, change a local control, switch to another tab and return. The state should remain. Other tools keep their own context.
4. Try the four front-page tool cards, **Open individually**, and **Reload current view**.
5. After a future source edit, save the corresponding file and reload its integrated tab to see the change.

The preview must permit JavaScript, local HTML frames, CDN internet access and WebGL for the genomic/molecular viewers. The launcher cannot bypass a preview that blocks frames. Frame page-load status is separate from library readiness shown inside each explorer.

All records are invented. No patient data, real cell line, clinical interpretation, uncertainty displays or validated evolutionary/structural model is provided.
