import { WebGLRenderer, ACESFilmicToneMapping, SRGBColorSpace } from 'three';

function createRendererGL() {
    const renderer = new WebGLRenderer({
        antialias: false
    });

    renderer.setPixelRatio( 1 );

    // turn on soft shadows
    renderer.shadowMap.enabled = true;
    renderer.shadowMapSoft = true;

    //renderer.shadowMapBias = 0.039;
    renderer.shadowMapDarkness = 1;
    renderer.shadowMapWidth = 512;
    renderer.shadowMapHeight = 512;

    // color correct
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 10;

    return renderer;
}

export { createRendererGL };