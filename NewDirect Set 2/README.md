# NewDirect Set 2 — BC-DEMO-01

Four new, independently runnable HTML files with one consistent fictional clone identity. Previous folders and launchers remain untouched. There is no Müller plot or integrated application in this PR; integration is deferred until manual confirmation.

Open each code file in Cursor and use the same working HTML preview workflow. No localhost, npm installation or build is needed. Pinned CDN libraries require internet access; genomic/molecular views require WebGL.

## Identity and authored inheritance

BC-00 is a fictional mammary epithelial tumour founder, not a real breast cancer cell line or patient. The records reuse the earlier BC-DEMO-01 identity and its four invented markers.

| Clone | Parent | First snapshot | Colour         | Inherited markers         |
| ----- | ------ | -------------- | -------------- | ------------------------- |
| BC-00 | None   | T0             | Slate #64748B  | DEMO-V0                   |
| BC-01 | BC-00  | T1             | Teal #168A78   | DEMO-V0, DEMO-V1          |
| BC-02 | BC-00  | T1             | Purple #9467BD | DEMO-V0, DEMO-V2          |
| BC-03 | BC-01  | T2             | Orange #D58A35 | DEMO-V0, DEMO-V1, DEMO-V3 |

| Marker  | Introduced in | Fictional locus | Authored protein annotation |
| ------- | ------------- | --------------- | --------------------------- |
| DEMO-V0 | BC-00 / T0    | chr1:24000 A→G  | SYN-P1 residue 12 → H       |
| DEMO-V1 | BC-01 / T1    | chr1:24078 C→T  | SYN-P1 residue 38 → V       |
| DEMO-V2 | BC-02 / T1    | chr1:24186 G→A  | SYN-P1 residue 74 → K       |
| DEMO-V3 | BC-03 / T2    | chr1:24300 T→C  | SYN-P1 residue 112 → S      |

T0–T3 are ordered snapshots, not durations. No clone appears before its first snapshot. No additional variants arise after T2 in these fixed records. Genomic and protein annotations are independently authored, not a translated transcript or inferred causal relationship. No uncertainty displays, biological predictions or patient data are included.

Identical versioned records are embedded in each HTML file so every file works independently via `file://`. `window.BCND2` exposes the dataset for reproducible checks. Changing clone/observation reloads that file using URL parameters and resets its local view controls. A clone cannot be selected before emergence; go to the founder to view T0.

## Four tools

1. **01-phylogenetic-tree.html** retains the annotated radial atlas, zoom/rotation, search/filter, ancestry and SVG export, common ancestors, partial order, weighted/edge distances and normalized toy branch probabilities. The clone backbone is exactly BC-00 → BC-01/BC-02 and BC-01 → BC-03. Thirty-two illustrative sample tips per available clone preserve the dense visual format; they repeat clone attributes and are not additional clones or measurements. Sample-edge lengths and all branch probabilities are arbitrary illustration geometry, not inferred evolution or confidence.
2. **02-mutation-inheritance-matrix.html** retains binary matrix and heatmap views, supplied ancestry, set filters/Boolean operations, Hamming/Jaccard comparisons, keyboard navigation and CSV/JSON/SVG exports. The universe now contains the four shared markers and four clones (fewer at early snapshots), rather than unrelated extra rows. Pair calculations always use every marker available at that snapshot, unaffected by display filters. Context sets the initial comparison A; A/B comparison controls are local and do not change the identity panel.
3. **03-genomic-atlas.html** retains circular overview, linked Gosling tracks, chromosome/gene navigation, sequence lens, variant inspector, interval arithmetic and exports. Tracks show only the selected clone's inherited markers, coloured by the clone where each marker originated. Generated sequence at marker sites includes selected-clone alleles. The synthetic 3.4-Mb DEMO-4 assembly is not a human reference genome. SYN-P1 is an authored locus; background signals and arcs remain illustrative, not clone-specific predictions.
4. **04-molecular-explorer.html** retains Mol\* representations, sequence picking, opacity, ligand, PDB download, actual Cα distance annotations and rigid-transform readouts. The selected clone's authored SYN-P1 sequence and inherited marker list are applied to residue labels and exported PDB residue names. The schematic fold coordinates remain the same across clones: changing sequence does not simulate a structural effect. Uniform colour uses the selected clone's colour. Geometry transforms remain numeric/readout-only.

## Manual checks before merging

- Open all four files individually in Cursor. Select BC-03 / T3: confirm the same ancestry, colour and DEMO-V0/V1/V3 markers in each.
- Tree: select BC-03 and compare with BC-02; the common ancestor must be BC-00. Inspect annotation rings and probability labels.
- Matrix: compare BC-03 against BC-02: shared = 1, union = 4, Hamming = 3, Jaccard = 0.25. Check XOR, filters and heatmap.
- Genome: inspect the three inherited markers and sequence alleles; test pan/zoom and interval intersection.
- Molecule: inspect marker residues 12/38/112, switch representations, draw a Cα distance and test distance invariance under a rigid transform.
- Select BC-00 / T0: only BC-00 and DEMO-V0 should be available. Descendants cannot be selected before emergence. Visit BC-02 / T3 and confirm DEMO-V1/V3 are absent.

## Later integration — direct source references

The later integrated application must load these four saved HTML files directly, just as `newdirec-tests.html` loads the four files in `NewDirec Set`. Save a source change and reload its corresponding integrated tab to see it; do not copy module code into a launcher. Each folder's launcher must reference its own folder. This PR intentionally does not create that application or modify an existing launcher.
