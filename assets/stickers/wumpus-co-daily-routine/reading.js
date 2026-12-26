import image from './reading.png';
export default typeof image === 'string' ? image : image.src;
