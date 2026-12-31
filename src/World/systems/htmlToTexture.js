import * as htmlToImage from 'html-to-image';
import { toCanvas, toPixelData, toPng } from 'html-to-image';

import { MeshStandardMaterial, CanvasTexture } from 'three';

async function convertHTMLToTexture ( domNode, targetMesh ) {

    htmlToImage
        .toCanvas( domNode )

        .then(( canvas ) => {

            const texture = new CanvasTexture( canvas );
            console.log( canvas );

            //texture.flipY = false;
            targetMesh.material.map = texture;

        })

        .catch(( error ) => {
            console.log( 'HTML conversion failed', error );
        });
}

export { convertHTMLToTexture };