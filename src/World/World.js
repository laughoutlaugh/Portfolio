// Systems
import { createRenderer } from './systems/renderer';
import { Resizer } from './systems/Resizer';
import { Loop } from './systems/Loop';
import { Composer } from './systems/Composer';
//import Stats from 'stats.js';
import { PointerTracker } from './systems/Raycasting/PointerTracker';
import { InteractionManager } from './systems/Raycasting/InteractionManager';

// Components
import { createCamera } from './components/camera';
import { createScene } from './components/scene';
import { loadGLB } from './components/loadGLB';
import { setupRoom } from './components/StaticMeshes/setupRoom'
import { LeftMonitor } from './components/Interactables/LeftMonitor';
import { RightMonitor } from './components/Interactables/RightMonitor';

let camera, renderer, scene, controls, loop, resizer, composer, pointerTracker, interactionManager;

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


        // --=== Mouse Tracking ===--
        pointerTracker = new PointerTracker( renderer.domElement );
        interactionManager = new InteractionManager( scene, camera );

        window.addEventListener( 'mousemove', ( event ) => {
            pointerTracker.setPickPos( event );
            console.log( pointerTracker.getPickPos() );
            interactionManager.setPickPos = pointerTracker.getPickPos();
        } );
        window.addEventListener( 'mouseout', ( event ) => {
            pointerTracker.clearPickPos( event );
        } );
        window.addEventListener( 'mouseleave', ( event ) => {
            pointerTracker.clearPickPos( event );
        });

        // --=== Loop and Resizing ===--
        loop = new Loop( camera, scene, renderer );
        loop.updatables.push( interactionManager );

        resizer = new Resizer( container, camera, renderer, composer );
    }

    async init() {

        const room = setupRoom( await loadGLB( '/blender-scene/staticDesk.glb' ));

        const leftMonitor = new LeftMonitor( await loadGLB( '/blender-scene/leftMonitor.glb' ));
        const rightMonitor = new RightMonitor( await loadGLB( '/blender-scene/rightMonitor.glb' ));

        interactionManager.interactableObjects.push( leftMonitor, rightMonitor );

        scene.add( room, leftMonitor, rightMonitor );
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