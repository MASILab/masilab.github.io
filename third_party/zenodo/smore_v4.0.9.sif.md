# SMORE — MASI Lab adapted container (`smore_v4.0.9.sif`)

## Summary

JHU SMORE self-supervised MRI super-resolution, containerized for the MASI Snakemake workflow.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`smore_v4.0.9.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Johns Hopkins University — Imaging and Applications Analysis Lab (S. Zhao, C. Dewey, B. Landman et al.). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity exec run-smore --in-fpath --out-dir + thickness + blur kernel; GPU optional.

## Citation

Please cite the underlying work:

S. Zhao, C. F. Dewey, D. J. T. Pham et al., "SMORE: A Self-Supervised Anti-Aliasing Super-Resolution Algorithm for MRI Using Deep-Learning-Based Iterative Reconstruction" [IEEE Transactions on Medical Imaging](https://doi.org/10.1109/TMI.2020.3037187), 2021.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
