import { GLTFLoader } from 'three/addons/loaders/GLTFLoader';

async function loadGLB( modelURL = '' ) {
    const loader = new GLTFLoader();

    try {

        return await loader.loadAsync( modelURL );

    } catch ( error ) {

        console.error( 'Failed to load model', error );
        throw error;

    }
}

export { loadGLB };