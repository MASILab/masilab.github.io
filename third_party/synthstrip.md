---
title: SynthStrip
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 3
summary: "Deep-learning skull-stripping for any brain image (contrast- and resolution-robust)"
zenodo: pending
license: "Apache-2.0"
repo: https://github.com/nipreps/synthstrip
---

SynthStrip is a learned skull-stripping model that runs in seconds on any
contrast and resolution, including non-human primates and fetal/infant
brains. It emits both the skull-stripped image and a binary brain mask.

## In the MASI workflow

Used as step 1 of the `n4_correction` rules (skull-strip → ANTs N4 bias
field correction), and as the fallback brain-mask generator for pipelines
that need a mask but are not running SynthSeg.

## Usage

```bash
mkdir -p OUTPUTS
singularity run -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/synthstrip.1.5.sif \
    -i /INPUTS/T1.nii.gz \
    -o /OUTPUTS/skull_stripped.nii.gz \
    -m /OUTPUTS/binary_mask.nii.gz
```

## References

{: .citation}
T. Hoopes, J. Mora, A. V. Dalca, B. Fischl, M. Reuter et al., "SynthStrip: skull-stripping for any brain image" [ISMRM 2022 annual meeting](https://doi.org/10.58530/2022/2686), 2022.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
