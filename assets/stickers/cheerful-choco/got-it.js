import image from './got-it.png';
export default typeof image === 'string' ? image : image.src;
