import image from './heya.png';
export default typeof image === 'string' ? image : image.src;
