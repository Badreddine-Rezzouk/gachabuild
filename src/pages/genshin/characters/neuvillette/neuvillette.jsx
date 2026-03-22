import {Component} from "react";

import neuvilletteThumbnail from "/src/assets/images/genshin/neuvillette/neuvillette-thumbnail.png";

class Neuvillette extends Component {
    render(){
        return (
            <>
                <p> Nevillette </p>
            </>
        )
    }
}
export const PreviewNeuvillette = () => (
    <div style={{ width: '100px', height: '100px' }}>
        <img src={neuvilletteThumbnail} alt="Neuvillette Thumbnail" style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '1rem' }} />
    </div>
);

export const characterElement = 'hydro';
export const characterRarity = '5-stars';

export default Neuvillette