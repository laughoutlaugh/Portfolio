import { WebGLRenderer } from 'three';

function createRendererGL() {
    const renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
    });

    // turn on soft shadows
    renderer.shadowMap.enabled = true;
    renderer.shadowMapSoft = true;

    //renderer.shadowMapBias = 0.039;
    renderer.shadowMapDarkness = 1;
    renderer.shadowMapWidth = 512;
    renderer.shadowMapHeight = 512;

    //renderer.toneMapping = NeutralToneMapping;

    return renderer;
}

export { createRendererGL };