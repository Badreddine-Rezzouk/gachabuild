import {Component} from "react";

import ventiThumbnail from "/src/assets/images/genshin/venti/venti-thumbnail.png";

class Venti extends Component {
    render(){
        return (
            <>
            </>
        )
    }
}
export const PreviewVenti = () => (
    <div style={{ width: '100px', height: '100px' }}>
        <img src={ventiThumbnail} alt="Venti Thumbnail" style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: '1rem' }} />
    </div>
);

export const characterElement = 'anemo';
export const characterRarity = '5-stars';

export default Venti