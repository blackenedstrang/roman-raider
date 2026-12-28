import type { Theme } from '../sim/types';

export type Tree = 'pine' | 'oak' | 'cypress' | 'palm' | 'snowpine' | 'dead' | 'olive' | 'poplar';
export type Style = 'wood' | 'stone' | 'sand' | 'marble' | 'snow' | 'rome' | 'dark' | 'steppe';
export interface Air {
  top: number; low: number; sun: number; sunPower: number; sunAt: [number, number, number]; sky: number; soil: number; hemi: number;
  fog: number; near: number; far: number;
  ground: [number, number, number]; path: number; grass: [number, number] | null; hill: number; rock: number;
  trees: Tree[]; weather: 'none' | 'snow' | 'sand' | 'ember' | 'leaf' | 'fly'; style: Style; stars: boolean; cloud: number;
}
export const AIR: Record<Theme, Air> = {
  forest: { top: 0x3f86cf, low: 0xd4e8e2, sun: 0xfff0cf, sunPower: 3.1, sunAt: [-0.5, 0.75, -0.45], sky: 0xbfe0ff, soil: 0x6a7a3c, hemi: 1.15, fog: 0xc4dcd4, near: 60, far: 210, ground: [0x5f8a3a, 0x77a046, 0x4c7330], path: 0xa98a5c, grass: [0x4f8230, 0x9ac255], hill: 0x4b7436, rock: 0x8c8a80, trees: ['pine', 'oak', 'pine'], weather: 'leaf', style: 'wood', stars: false, cloud: 0.55 },
  coast: { top: 0x2b7fd6, low: 0xf6e7c4, sun: 0xfff1d0, sunPower: 3.4, sunAt: [0.55, 0.7, -0.4], sky: 0xcde9ff, soil: 0xb59a62, hemi: 1.1, fog: 0xf0e2c0, near: 65, far: 220, ground: [0xd2b377, 0xdfc68e, 0xb9a062], path: 0xe6d3a4, grass: [0x8a9a48, 0xc3c070], hill: 0xc0a468, rock: 0xb59a72, trees: ['palm', 'olive'], weather: 'none', style: 'sand', stars: false, cloud: 0.35 },
  desert: { top: 0x3a7cc9, low: 0xffdca0, sun: 0xffe2ab, sunPower: 3.7, sunAt: [0.6, 0.55, -0.35], sky: 0xffe9c4, soil: 0xc99a55, hemi: 1, fog: 0xf7d49a, near: 55, far: 210, ground: [0xe0b36a, 0xecc683, 0xcf9d55], path: 0xf3d9a0, grass: null, hill: 0xdba95f, rock: 0xc08a50, trees: ['palm'], weather: 'sand', style: 'sand', stars: false, cloud: 0.12 },
  marble: { top: 0x2f78d8, low: 0xe4f0f8, sun: 0xfff6e2, sunPower: 3.4, sunAt: [-0.6, 0.7, -0.35], sky: 0xd2eaff, soil: 0x8f9a66, hemi: 1.2, fog: 0xd5e6f0, near: 65, far: 230, ground: [0x8f9f58, 0xa9b26c, 0x7a8a4c], path: 0xded3bc, grass: [0x7d9340, 0xc7c878], hill: 0x8e9a62, rock: 0xd2cec4, trees: ['cypress', 'olive'], weather: 'none', style: 'marble', stars: false, cloud: 0.5 },
  snow: { top: 0x5a86b8, low: 0xe8f0f8, sun: 0xfff2e2, sunPower: 2.6, sunAt: [0.6, 0.45, -0.5], sky: 0xdcebff, soil: 0xa4b4c8, hemi: 1.35, fog: 0xdbe6f0, near: 45, far: 180, ground: [0xe6eef6, 0xf6faff, 0xcbd8e6], path: 0xb8b2aa, grass: null, hill: 0xe2ebf5, rock: 0x7d8894, trees: ['snowpine', 'snowpine', 'dead'], weather: 'snow', style: 'snow', stars: false, cloud: 0.75 },
  steppe: { top: 0x35508f, low: 0xffb066, sun: 0xffb46a, sunPower: 3.5, sunAt: [0.75, 0.3, 0.35], sky: 0xffcf9e, soil: 0x8a6a3a, hemi: 0.95, fog: 0xf2a868, near: 55, far: 220, ground: [0xb99445, 0xcfae5c, 0x9c7a38], path: 0xc9a878, grass: [0xb08a30, 0xf0cf70], hill: 0xa88040, rock: 0x9a7a5a, trees: ['dead', 'poplar'], weather: 'fly', style: 'steppe', stars: false, cloud: 0.6 },
  rome: { top: 0x2f7ad0, low: 0xffe6c0, sun: 0xffecc8, sunPower: 3.3, sunAt: [-0.65, 0.6, 0.3], sky: 0xcfe6ff, soil: 0x8a9050, hemi: 1.15, fog: 0xf0dfc0, near: 65, far: 220, ground: [0x7d9a42, 0x98b056, 0x688638], path: 0xd3bd92, grass: [0x6f9234, 0xc2ca64], hill: 0x7f9446, rock: 0xb0a48c, trees: ['cypress', 'olive', 'poplar'], weather: 'fly', style: 'rome', stars: false, cloud: 0.45 },
  night: { top: 0x070d2a, low: 0x2c4a80, sun: 0x9fc0ff, sunPower: 1.9, sunAt: [-0.5, 0.7, 0.3], sky: 0x6f94e0, soil: 0x25304a, hemi: 1.15, fog: 0x1d3160, near: 40, far: 170, ground: [0x3f5a42, 0x4d6a4c, 0x33493a], path: 0x7a735f, grass: [0x34563c, 0x5f8a60], hill: 0x2c4238, rock: 0x596070, trees: ['cypress', 'olive', 'poplar'], weather: 'fly', style: 'rome', stars: true, cloud: 0.3 },
  dark: { top: 0x160a18, low: 0xb8401c, sun: 0xff9a5c, sunPower: 2.7, sunAt: [0.35, 0.5, -0.6], sky: 0xc07a70, soil: 0x3a2320, hemi: 1.05, fog: 0x6e2a1c, near: 45, far: 180, ground: [0x4a3a34, 0x5a463c, 0x392c2a], path: 0x7a655a, grass: null, hill: 0x3a2a28, rock: 0x4c4248, trees: ['dead'], weather: 'ember', style: 'dark', stars: true, cloud: 0.8 },
};
