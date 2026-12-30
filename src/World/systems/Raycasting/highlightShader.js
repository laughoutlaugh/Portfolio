import { ShaderMaterial, Color } from 'three';

function createStripeShaderMat( target ) {
    const targetTexture = target.material.map;

    return new ShaderMaterial({
        uniforms: {
            //transparent: true,
            depthWrite: false,
            map: { value: targetTexture },
            strength: { value: 0.75 },
            color: { value: new Color('#913E0F') },
        },
        vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
        fragmentShader: `
        uniform sampler2D map;
        uniform float strength;
        uniform vec3 color;
        varying vec2 vUv;

        void main() {
            float density = 13.0;
            vec2 g = fract(vUv * density);

            float lw = 0.4;
            float line = step(1.0 - lw, g.y);

            line = min(line, 1.0);
            
            vec3 effectColor = vec3(line * color);
            
            vec4 texel = texture2D(map, vUv);
            gl_FragColor = vec4(mix(texel.rgb, effectColor, strength), texel.a);
        }
    `
    });
}

export { createStripeShaderMat };

/*
            float pattern = fract((vUv.x + vUv.y ) * 5.0);

            float stripe = step(0.4, pattern);

            gl_FragColor = texture2D(map, vUv);
            gl_FragColor = vec4(1.0, 0.5, 0.0, stripe * 0.6);
 */