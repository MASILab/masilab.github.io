---
title: Thalamic Nuclei Connectivity
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 13
summary: "CNN-based thalamic nuclei segmentation and thalamo-cortical connectivity"
zenodo: pending
license: "Proprietary — see original authors"
---

This pipeline segments individual thalamic nuclei with multi-planar
cascaded CNNs running on FreeSurfer + MRtrix infrastructure, then
quantifies structural connectivity from each nucleus to cortical and
subcortical ROIs.

## In the MASI workflow

The `thalamus_connectivity` rules consume T1, a whole-brain segmentation,
FreeSurfer `aseg`/aparcaseg, and PreQual DWI. The container runs
`/CODE/main.sh` with a FreeSurfer license bind and b-value window flags.

## Usage

```bash
mkdir -p OUTPUTS
singularity exec -e --contain \
    --bind ${PWD}/license.txt:/usr/local/freesurfer/8.1.0-1/.license \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/thalamus_connectivity_v0.1.simg /CODE/main.sh \
    --bmin 800 --bmax 1200 \
    /INPUTS/dwmri.nii.gz /INPUTS/dwi.bval /INPUTS/dwi.bvec \
    /INPUTS/mask.nii.gz /INPUTS/T1.nii.gz /INPUTS/seg.nii.gz \
    /INPUTS/t1tob0.mat /INPUTS/aseg.nii.gz /INPUTS/aparc.nii.gz
```

Outputs: per-nucleus segmentations and nucleus-to-ROI connectivity matrices.

## References

{: .citation}
D. Majdi, V. Keerthivasan, C. B. Rutt et al., "Automated thalamic nuclei segmentation using multi-planar cascaded convolutional neural networks" [Magnetic Resonance Imaging](https://doi.org/10.1016/j.mri.2020.08.005), 2020.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
