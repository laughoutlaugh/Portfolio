import { GLTFLoader } from 'three/addons/loaders/GLTFLoader';

async function loadGLB( modelURL = '' ) {
    const loader = new GLTFLoader();

    try {

        const modelData = await loader.loadAsync( modelURL );
        console.log( 'Loaded model data', modelData );

        return modelData;

    } catch ( error ) {
        console.error( 'Failed to load model', error );
        throw error;
    }
}

export { loadGLB };