// Systems
import { createRendererGL } from './systems/Rendering/renderer';
import { Resizer } from './systems/Resizer';
import { Loop } from './systems/Loop';
import { PointerTracker } from './systems/Raycasting/PointerTracker';
import { InteractionManager } from './systems/Raycasting/InteractionManager';
import { convertHTMLToTexture } from './systems/htmlToTexture';
import { createPSXShader } from "./systems/Rendering/psxShader";
import { adjustCamera } from "./systems/Raycasting/cameraTilting";


// Components
import { createCamera } from './components/camera';
import { createScene } from './components/scene';
import { loadGLB } from './components/loadGLB';
import { setupRoom } from './components/StaticMeshes/setupRoom'
import { LeftScreen } from './components/Interactables/LeftScreen';
import { RightScreen } from './components/Interactables/RightScreen';


let camera, renderer, scene, loop, resizerGL, resizerPSX , pointerTracker, interactionManager, psxShader;

class World {
    constructor( container ) {

        // --=== Infrastructure ===--
        camera = createCamera();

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
        interactionManager = new InteractionManager( scene, camera );

        window.addEventListener( 'mousemove', ( event ) => {

            pointerTracker.setPickPos( event );

            let pickPos = pointerTracker.getPickPos();
            interactionManager.setPickPos( pickPos );

            adjustCamera( camera, pickPos );

        } );
        window.addEventListener( 'mouseout', ( event ) => {
            pointerTracker.clearPickPos( event );


        } );
        window.addEventListener( 'mouseleave', ( event ) => {
            pointerTracker.clearPickPos( event );

        });

        // --=== Loop and Resizing ===--
        loop = new Loop( camera, scene, renderer, () => psxShader.render() );
        loop.updatables.push( interactionManager );

        resizerGL = new Resizer( container, camera, renderer );
        resizerPSX = new Resizer( container, camera, psxShader );

    }

    async init( textureElem ) {

        const room = setupRoom( await loadGLB( '/blender-scene/staticDesk.glb' ));
        console.log( 'Room loaded', room );

        const leftScreen = new LeftScreen( await loadGLB( '/blender-scene/leftScreen.glb' ));
        const rightScreen = new RightScreen( await loadGLB( '/blender-scene/rightScreen.glb' ));
        console.log( 'Screens loaded', leftScreen.mesh );

        interactionManager.interactableObjects.push( leftScreen, rightScreen );

        scene.add( room, leftScreen, rightScreen );

        // set texture source to visible before rendering
        textureElem.querySelector( '.buttons-container' ).style.visibility = 'visible';
        // convert HTML+CSS from textureElem into canvas element and attach to provided mesh
        await convertHTMLToTexture( textureElem, leftScreen.mesh );

    }

    // --=== Scene Rendering ===--
    render() {  // render single frame
        rendererGL.render( sceneGL, camera );
        rendererCSS.render( sceneCSS, camera );
    }

    start() {   // initiate loop
        loop.start();
    }

    stop() {    // stop loop
        loop.stop();
    }
}

export { World };


/**
 * Mouse moves up ( pickPos.y increases ), camera.rotation.x increases
 * Mouse moves down ( pickPos.y decreases ), camera.rotation.x decreases
 * Mouse moves left ( pickPos.x decreases ), camera.rotation.y decreases
 * Mouse moves right ( pickPos.x increases ), camera.rotation.y increases
 */