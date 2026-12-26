import image from './dead.png';
export default typeof image === 'string' ? image : image.src;
