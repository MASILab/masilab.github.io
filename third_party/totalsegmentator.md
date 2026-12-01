---
title: TotalSegmentator
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 14
summary: "Segmentation of 104 anatomical structures in CT"
zenodo: pending
license: "Apache-2.0 (code); model weights: non-commercial terms"
repo: https://github.com/MIC-DKFZ/TotalSegmentator
---

TotalSegmentator segments 104 anatomical structures in CT images, robust to
contrast agents, pathologies, and field-of-view changes. Our CT workflow
uses it for whole-body organ masks and volume statistics.

## In the MASI workflow

The `totalsegmentator` rules run per-task GPU segmentation and emit label
maps plus statistics and QC overlays.

## Usage

```bash
mkdir -p OUTPUTS
singularity run --nv -e --contain \
    -B ${PWD}/CT.nii.gz:/data/input.nii.gz:ro \
    -B ${PWD}/OUTPUTS:/output \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/totalseg_052026_v2.sif \
    --task total --device gpu --statistics --qa
```

## References

{: .citation}
J. Wasserthal, P.-C. Breit et al., "TotalSegmentator: Robust Segmentation of 104 Anatomic Structures in CT Images" [Radiology: Artificial Intelligence](https://doi.org/10.1148/ryai.230024), 2023.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
