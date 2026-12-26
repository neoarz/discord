import image from './broke.png';
export default typeof image === 'string' ? image : image.src;
