import image from './extra.png';
export default typeof image === 'string' ? image : image.src;
