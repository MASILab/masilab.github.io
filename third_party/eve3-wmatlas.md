---
title: EVE3 WM Atlas
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 12
summary: "JHU/EVE3 white matter atlas registration with DTI metric extraction"
zenodo: pending
license: "Proprietary atlas data"
---

This image wraps the EVE3 reference-brain ecosystem: tensor fitting,
registration to atlas space, and per-tract extraction of FA, MD, AD, and
RD. The atlas data descends from the JHU stereotaxic white-matter atlases
(Mori et al.).


## Container images

| Image | Used by | Notes |
|:------|:--------|:------|
| `WMAtlas_v1.5.simg` | `eve3` rules; also `eclare` inter-anat registration | ships ANTs for registration |


## In the MASI workflow

The `eve3` rules take PreQual outputs + T1 + a whole-brain segmentation and
produce atlas-space DTI metrics; the `eclare` rules reuse the image's
bundled `antsRegistration` for cross-modality (inter-anatomical) alignment.

## Usage

```bash
mkdir -p OUTPUTS
singularity run -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/WMAtlas_v1.5.simg --EVE3 --low 0.2 --high 0.8
```

INPUTS: `dwmri.nii.gz`, bval, bvec, mask, T1. Outputs: tensor metrics,
atlas-space warped DWI, and per-ROI tract means.

## References

{: .citation}
S. Mori, K. Oishi, H. Jiang et al., "Stereotaxic white matter atlas based on diffusion tensor imaging in an ICBM template" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2007.12.035), 2008.<br /><br />
A. L. W. Nowinski, "Towards an Architecture of a Multi-purpose, User-Extendable Reference Human Brain Atlas" [Neuroinformatics](https://doi.org/10.1007/s12021-021-09555-2), 2022 (EVE3 architecture).

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
