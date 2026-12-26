import image from './poop.png';
export default typeof image === 'string' ? image : image.src;
