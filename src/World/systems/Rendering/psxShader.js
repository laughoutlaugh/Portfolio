import { PSXPipeline } from '/threejs-psx-shader-main/index.js'

function createPSXShader( renderer, scene, camera ) {

    const psxShader = new PSXPipeline( renderer, scene, camera );
    psxShader.setSize( window.innerWidth, window.innerHeight );

    psxShader.getEffect('pixelation').settings.resolutionHeight = 512;
    //psxShader.getEffect('fog').settings.density = 0.05;
    psxShader.getEffect('fog').settings.color = '#8f949c';
    //psxShader.getEffect('crt').settings.bend = 8;
    psxShader.getEffect('crt').enabled = false;                 // disable a single pass

    // dithering settings
    psxShader.getEffect('dithering').settings.pattern = 'psx';  // the PS1 GPU pattern
    psxShader.getEffect('dithering').settings.strength = 1.0;
    psxShader.getEffect('dithering').settings.scale = 2.0;
    psxShader.getEffect('dithering').settings.colorSteps = 20;  // color levels per channel


    return psxShader;

}

export { createPSXShader };