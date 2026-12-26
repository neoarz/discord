import image from './cheeky.png';
export default typeof image === 'string' ? image : image.src;
