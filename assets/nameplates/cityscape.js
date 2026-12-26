import image from './cityscape.png';
export default typeof image === 'string' ? image : image.src;
