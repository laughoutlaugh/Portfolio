import { GLTFLoader } from 'three/addons/loaders/GLTFLoader';
import { setupRoom } from './setupRoom';

async function loadRoom() {
    const loader = new GLTFLoader();

    try {

        const roomData = await loader.loadAsync( '/blender-scene/staticDesk.glb' );
        console.log( 'Loaded room data', roomData );

        return setupRoom( roomData );

    } catch ( error ) {
        console.error( 'Failed to load room', error );
        throw error;
    }
}

export { loadRoom };