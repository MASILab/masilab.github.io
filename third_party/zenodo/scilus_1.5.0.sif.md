# scilpy / DIPY / MRtrix3 — MASI Lab adapted container (`scilus_1.5.0.sif`)

## Summary

Combined scilpy + DIPY + MRtrix3 diffusion toolbox (v1.5.0) used for DKI metric fitting and workflow utilities.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`scilus_1.5.0.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, SHC Methodology Group, Polytechnique Montréal (scilpy); E. Garyfallidis et al. (DIPY); J.-D. Tournier et al. (MRtrix3). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity exec with dipy_fit_dki or MRtrix3 commands; inputs mounted at /INPUTS, outputs at /OUTPUTS.

## Citation

Please cite the underlying work:

L. Renauld, A. Boré, S. Poirier et al., "Tractography analysis with the scilpy toolbox" [Aperture Neuro](https://doi.org/10.52294/001c.154022), 2026.<br /><br />
E. Garyfallidis, M. Brett et al., "Dipy, a library for the analysis of diffusion MRI data" [Frontiers in Neuroinformatics](https://doi.org/10.3389/fninf.2014.00008), 2014.<br /><br />
J.-D. Tournier, R. Smith, D. Raffelt et al., "MRtrix3: A fast, flexible and open software framework for medical image processing and visualisation" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2019.116137), 2019.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
