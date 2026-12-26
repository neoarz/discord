import image from './cold.png';
export default typeof image === 'string' ? image : image.src;
