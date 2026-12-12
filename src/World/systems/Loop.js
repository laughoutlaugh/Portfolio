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
     * @param {Stats} stats - Stats.js panel updated around each frame.
     * @param {() => void} [renderFrame] - Custom frame renderer, such as a post-processing composer.
     */
    constructor( camera, scene, renderer, renderFrame ) {
        this.camera = camera;
        this.scene = scene;
        this.renderer = renderer;
        // this.stats = stats;
        this.renderFrame = renderFrame || (() => this.renderer.render( this.scene, this.camera )); // Composer logic
        this.updatables = [];
    }

    /**
     * Starts the renderer's animation loop.
     * Each frame updates registered objects and renders the scene.
     *
     * @returns {void}
     */
    start() {
        this.renderer.setAnimationLoop(() => {
            //this.stats.begin();

            // tell every animated object to tick forward one frame
            this.tick();

            // render a frame
            this.renderer.render( this.scene, this.camera );

            //this.stats.end();
        });
    }

    stop() {
        this.renderer.setAnimationLoop( null );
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