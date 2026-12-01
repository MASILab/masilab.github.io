---
title: SMORE
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 9
summary: "Self-supervised anti-aliasing super-resolution for MRI"
zenodo: pending
license: "Proprietary — see upstream repository"
repo: https://github.com/IACL/SMORE
---

SMORE is a self-supervised, model-driven deep-learning method for
super-resolution and anti-aliasing of MRI volumes without training data.
Our workflow uses it to sharpen thick-slice acquisitions before
segmentation and atlas registration.

## In the MASI workflow

The `smore` rules run `run-smore` on an anatomical volume with the slice
thickness and blur-kernel file passed as flags (GPU optional via `--nv`);
the through-plane-resolved volume `<scan>_smore4.nii.gz` is emitted to
`/OUTPUTS`.

## Usage

```bash
mkdir -p OUTPUTS
singularity exec -e --contain $NV_FLAG \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/smore_v4.0.9.sif \
    run-smore --in-fpath /INPUTS/T1.nii.gz --out-dir /OUTPUTS \
        3.0 /opt/kernels/kernel_3mm.npy $GPU_FLAG
```

## References

{: .citation}
S. Zhao, C. F. Dewey, D. J. T. Pham et al., "SMORE: A Self-Supervised Anti-Aliasing Super-Resolution Algorithm for MRI Using Deep-Learning-Based Iterative Reconstruction" [IEEE Transactions on Medical Imaging](https://doi.org/10.1109/TMI.2020.3037187), 2021.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
