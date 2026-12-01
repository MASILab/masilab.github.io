---
title: FreeSurfer
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 1
summary: "Cortical surface reconstruction (recon-all) and NextBrain histology-informed segmentation"
zenodo: pending
license: "FreeSurfer software license"
repo: https://github.com/freesurfer/freesurfer
---

FreeSurfer is the standard cortical surface reconstruction and morphometry
package: it turns raw T1-weighted MRI into white/gray matter surfaces and
cortical parcellations with thickness, area, and volume measures. Two distinct
builds are used in our workflow for two distinct jobs — they are not
interchangeable, and only the 7.2.0 recon-all image needs a license bind.


{: .warning}
**FreeSurfer license.** FreeSurfer's terms require you to bind your own license
file into the container. *Draft state: while these pages are being written, the
MASI Lab license is bound by the workflow rules* — external runs must provide
`freesurfer_license` in `config.yaml` and bind the file (see usage).



## Container images

| Image | Used by | Notes |
|:------|:--------|:------|
| `freesurfer_7.2.0.sif` | `freesurfer` rules (recon-all) | license bind required |
| `freesurfer_8.2.0.sif` | `nextbrain_segmentation` rules | ships its own license file; no bind needed |


## In the MASI workflow

`recon-all` produces the subject surfaces consumed by superficial white matter
tractography, FreeSurfer-based masks, and volumetric QC. The 8.2.0 image runs
the NextBrain histological atlas segmentation (`mri_histo_atlas_segment_fireants`)
for CAA-study tissue/nucleus labels.

## Usage

### Cortical reconstruction (recon-all)

```bash
mkdir -p OUTPUTS/freesurfer
singularity exec -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B ${PWD}/license.txt:/usr/local/freesurfer/license.txt \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/freesurfer_7.2.0.sif \
    recon-all -subject sub-01 -sd /OUTPUTS/freesurfer \
        -i /INPUTS/T1.nii.gz -all -cw256 -threads 8
```

Expect 10–20 h per subject; outputs are a standard FreeSurfer subject
directory (`mri/`, `surf/`, `label/`, `stats/`).

### NextBrain histology-informed segmentation

Per hemisphere, after ANTs registration of T1 to the MNI template:

```bash
mri_histo_atlas_segment_fireants -i /INPUTS/T1.nii.gz \
    -a /nextbrain/atlas+lh.nii.gz -m /INPUTS/mask.nii.gz \
    -affine /tmp/ants2ras1.lh.txt -seg /OUTPUTS/seg_lh.nii.gz \
    -ants-xform /OUTPUTS/lh0Warp.nii.gz -cortex -qcortical 0.5
```

(This image embeds its own FreeSurfer license — no bind required.)

## References

{: .citation}
B. Fischl, "FreeSurfer" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2012.01.021), 2012.<br /><br />
B. Fischl, M. Sereno, A. Dale, "Cortical Surface-Based Analysis" [NeuroImage](https://doi.org/10.1006/nimg.1998.0396), 1999.<br /><br />
K. Puonti, M. Nolan, A. DiCamillo et al., "Fast segmentation with the NextBrain histological atlas" [Imaging Neuroscience](https://doi.org/10.1162/imag.a.1244), 2026.<br /><br />
M. Billot et al., "Robust machine learning segmentation for large-scale analysis of heterogeneous clinical brain MRI datasets" [PNAS](https://doi.org/10.1073/pnas.2216399120), 2023 (deep-learning segmentation family used across FreeSurfer-based tools).

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
