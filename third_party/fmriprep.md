---
title: fMRIPrep
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 2
summary: "Robust preprocessing pipeline for functional MRI (BIDS)"
zenodo: pending
license: "Apache-2.0"
repo: https://github.com/nipreps/fmriprep
---

fMRIPrep is the standard preprocessing pipeline for task-based and
resting-state functional MRI: fieldmap correction, head-motion handling,
anatomical and functional alignment, and CIFTI/standard-space outputs, run
on BIDS datasets with per-subject QC reports.

## In the MASI workflow

The `fmri_prep` rules take a BIDS-formatted subject/session (T1w + resting
or task runs) and produce preprocessed timeseries plus the confound
regressors and reports consumed by our connectivity pipelines. FreeSurfer
derivatives are reused when present; otherwise the rule stages a
`freesurfer_license` bind (see the FreeSurfer page).

## Usage

```bash
mkdir -p INPUTS OUTPUTS work
# INPUTS = BIDS dataset (dataset_description.json + sub-XX/...)
singularity run -e --contain \
    -B ${PWD}/INPUTS:/INPUTS:ro \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B ${PWD}/work:/tmp/fmriprep-work \
    -B ${PWD}/license.txt:/opt/freesurfer/license.txt \
    -B ${PWD}/fsdir:/opt/freesurfer/subjects \
/nfs2/harmonization/singularities/fmriprep-25.2.3.simg \
    /INPUTS /OUTPUTS participant \
        --participant-label sub-01 --nthreads 8 --level full \
        --fs-subjects-dir /opt/freesurfer/subjects \
        --skip-bids-validation --clean-workdir -vvv
```

Outputs: `OUTPUTS/` gets the BIDS-derived fmriprep tree
(`sub-01/func/*_space-MNI152NLin2009cAsym_desc-preproc_bold.nii.gz`,
confounds `.tsv`, QC `.html`).

## References

{: .citation}
O. Esteban, C. Markiewicz, R. Blair et al. (the fMRIPrep developers), "fMRIPrep: a robust preprocessing pipeline for functional MRI" [Nature Methods](https://doi.org/10.1038/s41592-018-0235-4), 2019.<br /><br />
A. Nieto-Castanon, "Adaptive-harmonic-noise fMRI" [bioRxiv](https://doi.org/10.1101/2020.07.20.212831), 2020 (compCor default in our runs).

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
