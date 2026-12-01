# EVE3 WM Atlas — MASI Lab adapted container (`WMAtlas_v1.5.simg`)

## Summary

EVE3 white-matter-atlas registration and DTI metric-extraction image, adapted (with ANTs bundled) for the MASI Snakemake workflow.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`WMAtlas_v1.5.simg` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, A. L. W. Nowinski / Intuitive Brain (EVE3 atlas); S. Mori et al. (JHU WM atlas). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity run --EVE3 on PreQual DWI + T1; emits atlas-space FA/MD/AD/RD and tract ROI summaries.

## Citation

Please cite the underlying work:

S. Mori, K. Oishi, H. Jiang et al., "Stereotaxic white matter atlas based on diffusion tensor imaging in an ICBM template" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2007.12.035), 2008.<br /><br />
A. L. W. Nowinski, "Towards an Architecture of a Multi-purpose, User-Extendable Reference Human Brain Atlas" [Neuroinformatics](https://doi.org/10.1007/s12021-021-09555-2), 2022 (EVE3 architecture).

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
