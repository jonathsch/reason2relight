<div align="center">

# Reason2Relight: Relighting Gaussian Scenes with VLM Priors

[Jonathan Schmidt](https://jonathsch.github.io/), &nbsp;
[Simon Giebenhain](https://simongiebenhain.github.io/), &nbsp;
[Matthias Nießner](https://niessnerlab.org/members/matthias_niessner/profile.html)

Technical University of Munich

[![Project Page](https://img.shields.io/badge/Project-Page-blue?logo=googlechrome&logoColor=white)](https://jonathsch.github.io/reason2relight/)
[![arXiv](https://img.shields.io/badge/arXiv-2612.02417-b31b1b?logo=arxiv&logoColor=white)](https://arxiv.org/abs/2612.02417)
[![Video](https://img.shields.io/badge/Video-YouTube-red?logo=youtube&logoColor=white)](https://www.youtube.com/watch?v=9tSpn0xwU90)

![Teaser](assets/teaser.jpg)

</div>

## ✨ Abstract

We introduce Reason2Relight, a method that converts any existing 3D Gaussian scene into a relightable representation by inferring materials through vision-language reasoning instead of inverse rendering. Recovering PBR materials from images is highly ambiguous. Inverse rendering requires accurate geometry, which real captures rarely provide, while current diffusion priors estimate roughness and metallicity inconsistently and with a systematic bias. Our key observation is that these two properties are largely semantic: they are approximately constant within an object part and follow from the surface's material and finish. We therefore segment rendered views of the scene into material parts and ask a pretrained vision-language model (VLM) to estimate their roughness and metallicity. With its world knowledge, the VLM is far more accurate than diffusion predictors. To obtain these parts, the VLM audits class-agnostic instance proposals and directs a promptable segmenter to split those that mix materials. We fuse the per-part estimates and diffusion-predicted albedo into per-Gaussian PBR attributes on the fixed geometry, without estimating the original scene illumination. Our method outperforms state-of-the-art inverse rendering approaches in material estimation and relighting across synthetic and real-world scenes, turning Gaussian reconstructions into high-quality relightable assets.

## 📅 Timeline

✅ Paper release (01.12.2026)  
⬜ Code release (coming soon)

## 📖 Citation

```bibtex
@article{schmidt2026reason2relight,
  title={Reason2Relight: Relighting Gaussian Scenes with VLM Priors},
  author={Jonathan Schmidt and Simon Giebenhain and Matthias Niessner},
  journal={arXiv preprint arXiv:2612.02417},
  year={2026},
}
```
