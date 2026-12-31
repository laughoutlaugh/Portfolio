// Components
import { CameraManager } from './components/CameraManager';
import { createScene } from './components/scene';
import { loadGLB } from './components/loadGLB';
import { setupRoom } from './components/StaticMeshes/setupRoom'
import { LeftScreen } from './components/Interactables/LeftScreen';
import { RightScreen } from './components/Interactables/RightScreen';
import { SchoolID } from './components/Interactables/SchoolID';

// Systems
import { createRendererGL } from './systems/Rendering/renderer';
import { Resizer } from './systems/Resizer';
import { Loop } from './systems/Loop';
import { PointerTracker } from './systems/Raycasting/PointerTracker';
import { InteractionManager } from './systems/Raycasting/InteractionManager';
import { createPSXShader } from "./systems/Rendering/psxShader";
import { convertHTMLToTexture } from './systems/htmlToTexture';

// test
import { TextureLoader } from 'three';
import { createStripeShaderMat } from "./systems/Raycasting/highlightShader";

let camera, camManager, camRig, renderer, scene, loop, resizerGL, resizerPSX , pointerTracker, interactionManager,
    psxShader;

/*
- Outline highlights
- Bloom effect

 */

class World {
    constructor( container ) {

        // --=== Infrastructure ===--
        camManager = new CameraManager();
        camera = camManager.camera;
        camRig = camManager.rig;
        camManager.setMark( 'main' );

        // --=== Renderers ===--
        // --- WebGL ---
        scene = createScene();

        renderer = createRendererGL();
        container.append( renderer.domElement ); // add canvas to container

        // --- PSXShader ---
        psxShader = createPSXShader( renderer, scene, camera );

        // --- Systems ---
        /*
        stats = new Stats();
        stats.showPanel( 0 );
        container.append( stats.dom );
         */

        // --=== Mouse Tracking & Raycasting ===--
        pointerTracker = new PointerTracker( renderer.domElement );
        interactionManager = new InteractionManager( scene, camManager );

        window.addEventListener( 'mousemove', ( event ) => {

            pointerTracker.setPickPos( event );

            let pickPos = pointerTracker.getPickPos();
            interactionManager.setPickPos( pickPos );

            camManager.adjustCamera( pickPos );

        } );
        window.addEventListener( 'mouseout', ( event ) => {
            pointerTracker.clearPickPos( event );


        } );
        window.addEventListener( 'mouseleave', ( event ) => {
            pointerTracker.clearPickPos( event );

        });
        window.addEventListener( 'click', ( event ) => {
            interactionManager.handleClick();
        })

        // --=== Loop and Resizing ===--
        loop = new Loop( camera, scene, renderer, () => psxShader.render() );
        loop.updatables.push( interactionManager );

        resizerGL = new Resizer( container, camera, renderer );
        resizerPSX = new Resizer( container, camera, psxShader );

        scene.add( camRig );

    }

    async init( document ) {

        const room = setupRoom( await loadGLB( '/blender-scene/staticDesk.glb' ));
        console.log( 'Room loaded', room );

        const leftScreen = new LeftScreen( await loadGLB( '/blender-scene/leftScreen.glb' ));

        const rightScreen = new RightScreen( await loadGLB( '/blender-scene/rightScreen.glb' ));
        console.log( 'Screens loaded', leftScreen.mesh );

        const schoolID = new SchoolID( await loadGLB( '/blender-scene/schoolID.glb' ));

        interactionManager.interactableObjects.push( leftScreen, rightScreen, schoolID );

        scene.add( room, leftScreen, rightScreen, schoolID );

        document.querySelector( '#texture-container' ).style.visibility = 'visible';
        leftScreen.convertToCanvasTexture( document, document.querySelector( '#texture-container' ) );
        await leftScreen.layeredCanvasTexture.setHTMLCanvas();

        rightScreen.convertToCanvasTexture( document );

        loop.updatables.push( leftScreen );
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
