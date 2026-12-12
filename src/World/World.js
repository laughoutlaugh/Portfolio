// Systems
import { createRenderer } from "./systems/renderer";
import { Resizer } from "./systems/Resizer";
import { createControls } from "./systems/controls";
import { Loop } from './systems/Loop';
import { Composer } from './systems/Composer';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader';
//import Stats from 'stats.js';

// Components
import { createCamera } from "./components/camera";
import { createScene } from "./components/scene";
import { loadRoom } from "./components/Room/loadRoom";

let camera, renderer, scene, controls, loop, resizer, composer, stats;

class World {
    constructor( container ) {
        // --=== Infrastructure ===--
        camera = createCamera();
        scene = createScene();
        renderer = createRenderer();
        composer = new Composer( scene, camera, renderer)
        container.append( renderer.domElement ); // add canvas to container

        // --- Systems ---
        /*
        stats = new Stats();
        stats.showPanel( 0 );
        container.append( stats.dom );
         */

        loop = new Loop( camera, scene, renderer, stats );
        resizer = new Resizer( container, camera, renderer );
        controls = createControls( camera, renderer.domElement );

        // --=== Models ===--

    }

    async init() {

        const room = await loadRoom();

        scene.add( room );
    }

    // --=== Scene Rendering ===--
    render() {  // render single frame
        renderer.render( scene, camera );
    }

    start() {   // initiate loop
        loop.start();
    }

    stop() {    // stop loop
        loop.stop();
    }
}

export { World };