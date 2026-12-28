import * as THREE from 'three';

/** A material that takes color, metal, roughness, and glow from each vertex. `flash` makes the figure white or red for a moment. */
export interface Paint extends THREE.MeshStandardMaterial { flash: { value: THREE.Vector4 } }
export function paint(o: THREE.MeshStandardMaterialParameters = {}): Paint {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, ...o }) as Paint;
  m.flash = { value: new THREE.Vector4(1, 0.2, 0.1, 0) };
  m.onBeforeCompile = (s) => {
    s.uniforms.flash = m.flash;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 mr; varying vec3 vMr;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMr = mr;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vMr; uniform vec4 flash;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vMr.y;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMr.x;')
      .replace('#include <emissivemap_fragment>', `
        totalEmissiveRadiance += diffuseColor.rgb * vMr.z;
        float rim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += diffuseColor.rgb * rim * 0.35;
        totalEmissiveRadiance += flash.rgb * flash.a * (0.35 + rim);`);
  };
  m.customProgramCacheKey = () => 'paint';
  return m;
}

export function canvasTexture(size: number, draw: (c: CanvasRenderingContext2D, s: number) => void, repeat = 1): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
