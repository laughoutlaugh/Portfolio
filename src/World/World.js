// Systems
import { createRendererGL } from './systems/rendererGL';
import { createRendererCSS } from  './systems/rendererCSS';
import { Resizer } from './systems/Resizer';
import { Loop } from './systems/Loop';
import { Composer } from './systems/Composer';
import { PointerTracker } from './systems/Raycasting/PointerTracker';
import { InteractionManager } from './systems/Raycasting/InteractionManager';
import { createCanvasTexture } from './systems/HTMLTexturing/createCanvasTexture';
import { convertHTML } from './systems/HTMLTexturing/htmlToCanvas';

// Components
import { createCamera } from './components/camera';
import { createScene } from './components/scene';
import { loadGLB } from './components/loadGLB';
import { setupRoom } from './components/StaticMeshes/setupRoom'
import { LeftScreen } from './components/Interactables/LeftScreen';
import { RightScreen } from './components/Interactables/RightScreen';
import { CSSObject } from './components/CSS3DScene/CSSObject';

// TESTING
import { createControls } from './systems/controls';
import { PlaneGeometry, MeshBasicMaterial, Mesh } from 'three';

let camera, rendererGL, rendererCSS, sceneGL, sceneCSS, loop, resizerGL, resizerCSS,
    composer, pointerTracker, interactionManager, cssObject, controls;

// ===============================
// =========== TESTING ===========
// ===============================
let testPlane;

class World {
    constructor( container, elementCSS ) {

        // --=== Infrastructure ===--
        camera = createCamera();

        // --=== Renderers ===--
        // --- CSS3D ---
        sceneCSS = createScene(); // separate scene for HTML/CSS elements

        rendererCSS = createRendererCSS( elementCSS ); // renderer for HTML/CSS elements within 3D space
        container.append( rendererCSS.domElement );

        // --- WebGL ---
        sceneGL = createScene();

        rendererGL = createRendererGL();
        container.append( rendererGL.domElement ); // add canvas to container


        // --- Composer ---
        composer = new Composer( sceneGL, camera, rendererGL );

        // --- Systems ---
        /*
        stats = new Stats();
        stats.showPanel( 0 );
        container.append( stats.dom );
         */

        // --=== CSS3D Stuff ( temp ) ===--
        cssObject = new CSSObject( elementCSS );
        sceneCSS.add( cssObject.object );


        // ===============================
        // =========== TESTING ===========
        // ===============================

        testPlane = new Mesh(
            new PlaneGeometry( 1.9, 1.3 ),
            new MeshBasicMaterial({})
        );
        sceneGL.add( testPlane );
        testPlane.position.set( 1.2, 4, -1.5 );
        testPlane.rotation.y = -Math.PI / 24;

        // ===============================
        // =========== TESTING ===========
        // ===============================


        // --=== Mouse Tracking ===--
        pointerTracker = new PointerTracker( rendererGL.domElement );
        interactionManager = new InteractionManager( sceneGL, camera );

        window.addEventListener( 'mousemove', ( event ) => {
            pointerTracker.setPickPos( event );
            interactionManager.setPickPos( pointerTracker.getPickPos() );
        } );
        window.addEventListener( 'mouseout', ( event ) => {
            pointerTracker.clearPickPos( event );
        } );
        window.addEventListener( 'mouseleave', ( event ) => {
            pointerTracker.clearPickPos( event );
        });

        // --=== Loop and Resizing ===--
        loop = new Loop( camera, sceneGL, rendererGL, sceneCSS, rendererCSS, () => composer.render() );
        loop.updatables.push( interactionManager );

        resizerGL = new Resizer( container, camera, rendererGL );
        resizerCSS = new Resizer( container, camera, rendererCSS );
    }

    async init( elementCSS ) {

        // ===============================
        // =========== TESTING ===========
        // ===============================

        // async html to image function
        console.log( elementCSS );
        console.log( elementCSS.getBoundingClientRect() );

        await convertHTML( elementCSS, testPlane );
        //testPlane.material = createCanvasTexture( await convertHTML( elementCSS ) );

        // set testPlane material to new canvas texture


        const room = setupRoom( await loadGLB( '/blender-scene/staticDesk.glb' ));

        const leftScreen = new LeftScreen( await loadGLB( '/blender-scene/leftScreen.glb' ));
        const rightScreen = new RightScreen( await loadGLB( '/blender-scene/rightScreen.glb' ));
        console.log( 'Screens loaded', leftScreen.mesh );

        interactionManager.interactableObjects.push( leftScreen, rightScreen );

        sceneGL.add( room, leftScreen, rightScreen );

        cssObject.setTarget( leftScreen.mesh );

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