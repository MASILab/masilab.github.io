# Thalamic Nuclei Connectivity — MASI Lab adapted container (`thalamus_connectivity_v0.1.simg`)

## Summary

Thalamic-nuclei CNN segmentation + thalamo-cortical connectivity pipeline, containerized for the MASI workflow (requires a FreeSurfer license bind).

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`thalamus_connectivity_v0.1.simg` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Majdi, Keerthivasan, Rutt et al.. MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity exec /CODE/main.sh with DWI/bval/bvec/mask/T1/seg/aseg/aparc inputs and --bmin/--bmax; see MASI tool page.

## Citation

Please cite the underlying work:

D. Majdi, V. Keerthivasan, C. B. Rutt et al., "Automated thalamic nuclei segmentation using multi-planar cascaded convolutional neural networks" [Magnetic Resonance Imaging](https://doi.org/10.1016/j.mri.2020.08.005), 2020.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
