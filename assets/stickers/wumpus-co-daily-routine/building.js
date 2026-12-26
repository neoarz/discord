import image from './building.png';
export default typeof image === 'string' ? image : image.src;
