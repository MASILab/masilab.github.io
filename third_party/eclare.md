---
title: ECLARE
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 10
summary: "Self-supervised cross-planar super-resolution for anisotropic MRI"
zenodo: pending
license: "GPL-3.0"
repo: https://github.com/sremedios/ECLARE
---

ECLARE (Efficient Cross-pLanAR learning for anisotropic rEsolution
enhancement) is a self-supervised deep-learning method that sharpens
in-plane detail of anisotropic clinical MRI (e.g. 0.8 x 0.8 x 3 mm T1)
without paired training data, by learning under a downsampling
consistency model.

## In the MASI workflow

The `eclare` rules super-resolve any anatomical modality whose slice
thickness exceeds the in-plane resolution threshold set in
`config/mri/eclare.yaml`; the sharpened volume feeds downstream
segmentation and registration. GPU execution is optional.

## Usage

```bash
mkdir -p OUTPUTS
singularity exec -e --contain $NV_FLAG \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/eclare_v1.0.0.sif \
    run-eclare --in-fpath /INPUTS/T1.nii.gz --out-dir /OUTPUTS \
        {slice_thickness_mm} {blur_kernel_file} $GPU_FLAG
```

Output: `T1_eclare.nii.gz` in the output directory.

## References

{: .citation}
R. Remedios, H. Wei, Y. B. Han, J. L. Prince, B. Landman, "ECLARE: efficient cross-planar learning for anisotropic resolution enhancement" [Journal of Medical Imaging](https://doi.org/10.1117/1.JMI.13.2.024001), 2026.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
