import image from './clumsy.png';
export default typeof image === 'string' ? image : image.src;
