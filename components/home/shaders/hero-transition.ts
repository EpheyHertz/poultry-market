export const heroTransitionVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const heroTransitionFragmentShader = `
  uniform sampler2D uTextureA; // Current photo being broken into tiles.
  uniform sampler2D uTextureB; // Next photo revealed beneath the tiles.
  uniform vec2 uResolution; // Canvas size in CSS pixels, used for cover cropping.
  uniform vec2 uTextureSizeA; // Pixel dimensions of the current photo.
  uniform vec2 uTextureSizeB; // Pixel dimensions of the next photo.
  uniform vec2 uGrid; // Number of tile columns and rows for this viewport.
  uniform vec2 uOrigin; // Normalized point from which the breakup wave begins.
  uniform float uProgress; // Damped transition progress from zero to one.
  uniform float uVariant; // Selects scatter, diagonal wipe, or radial burst.
  uniform float uTransitionEnabled; // Disables tile breakup when only one photo is active.

  varying vec2 vUv;

  float randomValue(vec2 value) {
    return fract(sin(dot(value, vec2(127.1, 311.7))) * 43758.5453);
  }

  mat2 rotate2d(float angle) {
    float sine = sin(angle);
    float cosine = cos(angle);
    return mat2(cosine, -sine, sine, cosine);
  }

  vec2 coverUv(vec2 uv, vec2 imageSize) {
    float screenAspect = uResolution.x / max(uResolution.y, 1.0);
    float imageAspect = imageSize.x / max(imageSize.y, 1.0);

    if (imageAspect > screenAspect) {
      float visibleWidth = screenAspect / imageAspect;
      uv.x = 0.5 + (uv.x - 0.5) * visibleWidth;
    } else {
      float visibleHeight = imageAspect / screenAspect;
      uv.y = 0.5 + (uv.y - 0.5) * visibleHeight;
    }

    return uv;
  }

  void main() {
    vec2 grid = max(uGrid, vec2(1.0));
    vec4 photoB = texture2D(uTextureB, coverUv(vUv, uTextureSizeB));

    if (uTransitionEnabled < 0.5) {
      gl_FragColor = texture2D(uTextureA, coverUv(vUv, uTextureSizeA));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return;
    }

    vec2 gridPosition = vUv * grid;
    vec2 tileId = floor(gridPosition);
    vec2 tileUv = fract(gridPosition) - 0.5;
    vec2 tileCenter = (tileId + 0.5) / grid;
    float seed = randomValue(tileId);
    float secondSeed = randomValue(tileId + vec2(19.19, 3.17));
    float distanceFromOrigin = distance(tileCenter, uOrigin) / 0.7071;
    float diagonalWave = tileCenter.x * 0.58 + (1.0 - tileCenter.y) * 0.42;
    float wave = distanceFromOrigin * 0.34 + seed * 0.17;
    if (uVariant > 0.5 && uVariant < 1.5) {
      wave = diagonalWave * 0.62 + seed * 0.13;
    } else if (uVariant >= 1.5) {
      wave = distanceFromOrigin * 0.46 + seed * 0.12;
    }
    float delay = clamp(wave, 0.0, 0.66);
    float tileProgress = clamp((uProgress - delay) / max(1.0 - delay, 0.001), 0.0, 1.0);
    float easedProgress = tileProgress * tileProgress * (3.0 - 2.0 * tileProgress);

    vec2 outward = normalize(tileCenter - uOrigin + vec2(0.0001));
    if (uVariant > 0.5 && uVariant < 1.5) {
      outward = normalize(vec2(1.0, 1.0));
    }
    float driftAmount = uVariant > 0.5 && uVariant < 1.5 ? 0.28 : 0.38;
    vec2 drift = outward * easedProgress * driftAmount + vec2(0.0, 0.32 * easedProgress);
    float spinAmount = uVariant >= 1.5 ? 1.35 : 1.1;
    float spin = (seed - 0.5) * spinAmount * easedProgress;
    float flipX = cos((seed - 0.5) * 3.14159 * 2.0 * easedProgress);
    float flipY = cos((secondSeed - 0.5) * 3.14159 * 2.0 * easedProgress);
    float shrink = mix(1.0, 0.045, easedProgress);

    vec2 sourceTileUv = rotate2d(-spin) * (tileUv - drift);
    sourceTileUv.x *= sign(flipX) / max(shrink * abs(flipX), 0.025);
    sourceTileUv.y *= sign(flipY) / max(shrink * abs(flipY), 0.025);

    float sourceExtent = max(abs(sourceTileUv.x), abs(sourceTileUv.y));
    float insideTile = 1.0 - step(0.5, sourceExtent);
    float fade = 1.0 - smoothstep(0.74, 1.0, easedProgress);
    float tileOpacity = insideTile * fade;
    vec2 sourceUv = (tileId + 0.5 + sourceTileUv) / grid;
    vec4 photoA = texture2D(uTextureA, coverUv(sourceUv, uTextureSizeA));
    vec3 color = mix(photoB.rgb, photoA.rgb, tileOpacity);

    float rim = smoothstep(0.38, 0.47, sourceExtent) *
      (1.0 - smoothstep(0.47, 0.5, sourceExtent));
    float rimPulse = (1.0 - abs(easedProgress * 2.0 - 1.0)) * insideTile;
    color += vec3(0.12, 0.78, 0.34) * rim * rimPulse * 0.7;

    float particleLife = smoothstep(0.18, 0.36, uProgress) *
      (1.0 - smoothstep(0.72, 0.94, uProgress));
    for (int index = 0; index < 4; index++) {
      float particleId = float(index);
      float particleSeed = randomValue(vec2(particleId, 8.31));
      vec2 particleDirection = normalize(vec2(particleSeed - 0.5, 0.65 + particleSeed));
      vec2 particlePosition = uOrigin + particleDirection * uProgress * 0.64;
      particlePosition.x += sin(uProgress * 5.0 + particleSeed * 6.28) * 0.035;
      float particleSize = 0.0035 + particleSeed * 0.0025;
      vec2 particleOffset = vUv - particlePosition;
      particleOffset = rotate2d(uProgress * 4.0 + particleSeed) * particleOffset;
      float particleShape = max(abs(particleOffset.x), abs(particleOffset.y) * 1.45);
      float particle = 1.0 - smoothstep(particleSize * 0.55, particleSize, particleShape);
      color = mix(color, vec3(1.0, 0.72, 0.28), particle * particleLife);
    }

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
