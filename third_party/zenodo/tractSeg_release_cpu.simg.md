# TractSeg — MASI Lab adapted container (`tractSeg_release_cpu.simg`)

## Summary

TractSeg white matter tract segmentation (CPU release), containerized for the MASI White Matter Learning pipeline.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`tractSeg_release_cpu.simg` as adapted, packaged, and validated by the Medical Analysis,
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

TractSeg -i dwi --raw_diffusion_input --output_dir /OUTPUTS; inputs mounted at /INPUTS.

## Citation

Please cite the underlying work:

J. Wasserthal, P. Neher, K. Maier-Hein, "TractSeg - Fast and accurate white matter tract segmentation" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2018.07.070), 2018.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
