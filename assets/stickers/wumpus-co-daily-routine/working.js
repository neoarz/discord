import image from './working.png';
export default typeof image === 'string' ? image : image.src;
