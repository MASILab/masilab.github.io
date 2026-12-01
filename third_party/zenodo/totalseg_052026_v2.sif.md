# TotalSegmentator — MASI Lab adapted container (`totalseg_052026_v2.sif`)

## Summary

TotalSegmentator CT segmentation, containerized with MASI standardized mounts and per-task statistics/QC output.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`totalseg_052026_v2.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Division of Medical Image Computing, German Cancer Research Center (MIC-DKFZ). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity run --nv with --task/--device/--statistics/--qa flags; input bound at /data/input.nii.gz.

## Citation

Please cite the underlying work:

J. Wasserthal, P.-C. Breit et al., "TotalSegmentator: Robust Segmentation of 104 Anatomic Structures in CT Images" [Radiology: Artificial Intelligence](https://doi.org/10.1148/ryai.230024), 2023.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
