import image from './omg.png';
export default typeof image === 'string' ? image : image.src;
