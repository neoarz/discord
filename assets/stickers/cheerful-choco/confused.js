import image from './confused.png';
export default typeof image === 'string' ? image : image.src;
