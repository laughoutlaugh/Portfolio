import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Vector3 } from 'three';

function createControls( camera, canvas ){
    const controls = new OrbitControls( camera, canvas );

    controls.enableDamping = true               // add inertia to movement
    controls.dampingFactor = 1.5;               // amount of inertia
    controls.target.set( -0.2, 3.8, -1 );    // target of controls
    controls.update();

    //
    controls.tick = () => {
        controls.update();
    }

    return controls;
}

export { createControls };