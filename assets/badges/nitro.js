import image from './nitro.png';
export default typeof image === 'string' ? image : image.src;
