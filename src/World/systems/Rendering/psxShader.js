import { PSXPipeline } from '/threejs-psx-shader-main/index.js'

function createPSXShader( renderer, scene, camera ) {

    const psxShader = new PSXPipeline( renderer, scene, camera );
    psxShader.setSize( window.innerWidth, window.innerHeight );

    psxShader.getEffect('pixelation').settings.resolutionHeight = 340;
    psxShader.getEffect('pixelation').settings.steps = 32;      // color levels per channel
    psxShader.getEffect('dithering').settings.pattern = 'psxShader';  // the PS1 GPU pattern
    psxShader.getEffect('fog').settings.density = 0.05;
    psxShader.getEffect('fog').settings.color = '#8f949c';
    psxShader.getEffect('crt').settings.bend = 8;
    //psxShader.getEffect('crt').enabled = true;                 // disable a single pass


    return psxShader;

}

export { createPSXShader };