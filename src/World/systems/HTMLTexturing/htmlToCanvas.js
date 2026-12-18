import * as htmlToImage from 'html-to-image';
import { toCanvas, toPixelData, toPng } from 'html-to-image';

import { MeshBasicMaterial } from 'three';
import download from "downloadjs";

async function convertHTML ( domNode, target ) {

    htmlToImage
        .toPng( domNode )
        .then((imgURL) => {

            download( imgURL, 'test.png' );

            //let img = new Image();
            //img.src = imgURL;
            //download( imgURL, 'testImg.png' );

            //console.log( imgURL );
            //console.log( target.material );

            //target.material = new MeshBasicMaterial({map: img});

        })

        //.then((c) => {
        //    const canvas = c;
        //    console.log( canvas );
        //})

        .catch((error) => {
            console.log('HTML conversion failed', error);
        });
}

export { convertHTML };