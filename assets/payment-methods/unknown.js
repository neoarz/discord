import image from './unknown.svg';
export default typeof image === 'string' ? image : image.src;
