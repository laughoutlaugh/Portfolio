import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function createControls( camera, canvas ){
    const controls = new OrbitControls( camera, canvas );

    controls.target.set( -0.8, 4.27, -0.1 );    // target of controls
    controls.update();

    //
    controls.tick = () => {
        controls.update();
    }

    return controls;
}

export { createControls };