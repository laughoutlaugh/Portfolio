import { MathUtils } from 'three';

function adjustCamera( camera, targetPick ) {

    const swayStrength = 4;

    let camRotationX = MathUtils.radToDeg( camera.rotation.x );
    let camRotationY = MathUtils.radToDeg( camera.rotation.y );

    camera.rotation.x = MathUtils.degToRad( camRotationX = - 9 + ( targetPick.y * swayStrength ) );
    camera.rotation.y = MathUtils.degToRad( camRotationY = - ( targetPick.x * swayStrength ) );

}

export { adjustCamera };