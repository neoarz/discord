import image from './sparkle.png';
export default typeof image === 'string' ? image : image.src;
