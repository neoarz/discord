import image from './mischief.png';
export default typeof image === 'string' ? image : image.src;
