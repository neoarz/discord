import image from './light.png';
export default typeof image === 'string' ? image : image.src;
