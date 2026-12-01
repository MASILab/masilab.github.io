# fMRIPrep — MASI Lab adapted container (`fmriprep-25.2.3.simg`)

## Summary

fMRIPrep (Nipreps) BIDS functional preprocessing, containerized and wired into the MASI Snakemake workflow.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`fmriprep-25.2.3.simg` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Nipreps developers (O. Esteban et al.). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

Run on a mounted BIDS dataset; bind a FreeSurfer license file. Full example on the MASI tool page.

## Citation

Please cite the underlying work:

O. Esteban, C. Markiewicz, R. Blair et al. (the fMRIPrep developers), "fMRIPrep: a robust preprocessing pipeline for functional MRI" [Nature Methods](https://doi.org/10.1038/s41592-018-0235-4), 2019.<br /><br />
A. Nieto-Castanon, "Adaptive-harmonic-noise fMRI" [bioRxiv](https://doi.org/10.1101/2020.07.20.212831), 2020 (compCor default in our runs).

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
