import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { DitherShader } from '/dither-postprocess/src/shader/dither-shader.js';
import { Color } from 'three';

class Composer {
    constructor( scene, camera, renderer ) {
        this.scene = scene;
        this.camera = camera;
        this.renderer = renderer;

        this.composer = new EffectComposer( this.renderer );
        this.composer.addPass( new RenderPass( this.scene, this.camera ) );

        const ditherPass = new ShaderPass( DitherShader );
        this.composer.addPass( ditherPass );

        ditherPass.matrixWidth = 4;
        ditherPass.matrixHeight = 4;
    }

    tick( delta ) {
        this.composer.render( delta );
    }
}

export { Composer };