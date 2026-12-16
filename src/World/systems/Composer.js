import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { FilmPass } from 'three/addons/postprocessing/FilmPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';

import { Vector2, NeutralToneMapping } from 'three';

class Composer {
    constructor( scene, camera, renderer ) {
        this.scene = scene;
        this.camera = camera;
        this.renderer = renderer;

        this.composer = new EffectComposer( this.renderer );
        this.composer.setSize( window.innerWidth, window.innerHeight );

        this.composer.addPass( new RenderPass( this.scene, this.camera ) );

        this.composer.addPass( new FXAAPass() );

        this.composer.addPass( new FilmPass() );

        this.composer.addPass( new OutputPass() );
    }

    render() {

        this.composer.render();
    }

}

export { Composer };