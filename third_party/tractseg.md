---
title: TractSeg
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 4
summary: "Fast white matter tract segmentation and endpoint surfaces from diffusion MRI"
zenodo: pending
license: "MIT (TractSeg); model weights: see upstream license terms"
repo: https://github.com/MIC-DKFZ/TractSeg
---

TractSeg segments 72 white matter bundles directly from a diffusion
orientation distribution — no tractography required — in a few minutes per
subject. It is the bundle-parcellation engine behind the MASI White Matter
Learning pipeline.

## In the MASI workflow

`white_matter_learning` runs this CPU image to produce per-bundle segmentations
and TOM maps (`OUTPUTS/tractSeg/segmentations`) that the MASI WM-learning model
then converts to bundle profiles.

## Usage

```bash
singularity run -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/tractSeg_release_cpu.simg \
    TractSeg -i /INPUTS/dwi.nii.gz --raw_diffusion_input \
    --output_dir /OUTPUTS --brain_mask /INPUTS/mask.nii.gz
```

Outputs: per-bundle NIfTIs, `WM_map.nii.gz`, `BA_map.nii.gz`, and TOM maps
under `OUTPUTS/tractSeg/orig/`.

## References

{: .citation}
J. Wasserthal, P. Neher, K. Maier-Hein, "TractSeg - Fast and accurate white matter tract segmentation" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2018.07.070), 2018.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
