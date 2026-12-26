import image from './domain.png';
export default typeof image === 'string' ? image : image.src;
