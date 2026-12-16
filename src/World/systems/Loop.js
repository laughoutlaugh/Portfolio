import { Timer } from 'three';

const timer = new Timer(); // for getting delta per tick

/**
 * Runs the animation loop, updates registered objects, and renders the scene.
 *
 * @class
 * @property {Array<{tick: (delta: number) => void}>} updatables - Objects updated once per frame.
 */
class Loop {
    /**
     * Creates a loop for the given scene, camera, renderer, and performance stats panel.
     *
     * @param {PerspectiveCamera} camera - Camera used to render the scene.
     * @param {Scene} scene - Scene rendered each frame.
     * @param {WebGLRenderer} renderer - Renderer that drives the animation loop.
     */
    constructor( camera, sceneGL, rendererGL, sceneCSS, rendererCSS, renderFrame = null ) {
        this.camera = camera;
        this.sceneGL = sceneGL;
        this.sceneCSS = sceneCSS;
        this.rendererGL = rendererGL;
        this.rendererCSS = rendererCSS;
        this.renderFrame = renderFrame || (() => this.rendererGL.render( this.sceneGL, this.camera ));
        this.updatables = [];
    }

    /**
     * Starts the renderer's animation loop.
     * Each frame updates registered objects and renders the scene.
     *
     * @returns {void}
     */
    start() {
        this.rendererGL.setAnimationLoop(() => {

            this.renderFrame();
            //this.rendererGL.render( this.sceneGL, this.camera );
            this.rendererCSS.render( this.sceneCSS, this.camera );

            // tell every animated object to tick forward one frame
            this.tick();

        });
    }

    stop() {
        this.rendererGL.setAnimationLoop( null );
    }

    /**
     * Updates all registered objects using the elapsed time since the previous frame.
     *
     * @returns {void}
     */
    tick() {
        // only call the getDelta once per frame
        timer.update();
        const delta = timer.getDelta();

        for ( const object of this.updatables ) {
            object.tick( delta );
        }
    }
}

export { Loop };