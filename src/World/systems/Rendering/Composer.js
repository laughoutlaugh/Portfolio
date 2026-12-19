import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { FilmPass } from 'three/addons/postprocessing/FilmPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RenderPixelatedPass } from 'three/addons/postprocessing/RenderPixelatedPass.js';

import { OrderedDitherPass } from "../../../../dither-postprocess/OrderedDitherPass";
import { GammaCorrectionShader } from 'three/examples/jsm/shaders/GammaCorrectionShader.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';

import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { Vector2, NeutralToneMapping } from 'three';

class Composer {
    constructor( scene, camera, renderer ) {

        this.scene = scene;
        this.camera = camera;
        this.renderer = renderer;


        this.composer = new EffectComposer( this.renderer );
        this.composer.setSize( window.innerWidth, window.innerHeight );

        this.composer.addPass( new RenderPass( this.scene, this.camera ) );

        //const renderPixelatedPass = new RenderPixelatedPass( 2, this.scene, this.camera );
        //this.composer.addPass( renderPixelatedPass )

        // try tone mapping
        // this.composer.addPass( new ShaderPass(  ) );

        //this.composer.addPass( new ShaderPass( GammaCorrectionShader ) );


        //this.composer.addPass( new OrderedDitherPass( 4, 0.5 ) );


        //const effectFXAA = new ShaderPass( FXAAShader );
        //this.composer.addPass( effectFXAA );


        this.composer.addPass( new OutputPass() );


        //this.composer.addPass( new FilmPass() );




    }

    render() {

        this.composer.render();

    }

}

export { Composer };